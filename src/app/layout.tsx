import { ClerkProvider } from "@clerk/nextjs";
import { shadcn } from "@clerk/ui/themes";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { connection } from "next/server";
import { PostHogIdentify } from "@/components/site/posthog-identify";
import { Toaster } from "@/components/ui/toaster";
import { site } from "@/config/site";
import { isClerkConfigured } from "@/lib/server/env";
import "./globals.css";
import "./clerk-theme.css";

// Fonts are bundled locally so builds never depend on Google Fonts being reachable.
// Both SIL Open Font License 1.1 (from @fontsource).
const youngSerif = localFont({
  src: "./fonts/YoungSerif-Regular.woff2",
  weight: "400",
  variable: "--font-young-serif",
  display: "swap",
});

const publicSans = localFont({
  src: "./fonts/PublicSans-Variable.woff2",
  weight: "100 900",
  variable: "--font-public-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  robots: site.indexable ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  // The nonce-based CSP (src/proxy.ts) needs every page rendered per request;
  // a statically rendered page has no request to read the nonce from.
  await connection();

  const content = (
    <>
      {children}
      <Toaster />
    </>
  );

  return (
    <html lang="en" className={`${youngSerif.variable} ${publicSans.variable}`}>
      <body className="flex min-h-dvh flex-col">
        {/*
          Conditional because ClerkProvider throws without a publishable key,
          and the public intake form must still render before credentials are
          provisioned. Every Clerk component below it is guarded the same way
          (see src/lib/server/env.ts).

          dynamic: renders per request so Clerk can tag its own <script> with
          the CSP nonce (src/lib/clerk-csp.ts). Without it, a strict CSP blocks clerk-js.
        */}
        {isClerkConfigured() ? (
          <ClerkProvider dynamic appearance={{ theme: shadcn, variables: { borderRadius: "6px" } }}>
            {content}
            <PostHogIdentify />
          </ClerkProvider>
        ) : (
          content
        )}
      </body>
    </html>
  );
}
