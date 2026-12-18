import Link from "next/link";
import type { Metadata } from "next";
import { AuthControls } from "@/components/auth/auth-controls";
import { ComingSoon } from "@/components/site/coming-soon";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { buttonVariants } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import { Shell } from "@/components/ui/shell";
import { HeroFile } from "@/components/site/hero-file";
import { site } from "@/config/site";
import { isClerkConfigured } from "@/lib/server/env";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
};

const STEPS = [
  {
    title: "Share one link",
    body: "Every client gets the same intake link. No app to install, no account to create. It opens straight on their phone.",
  },
  {
    title: "They fill it in once",
    body: "Owner details, every pet, vet and emergency contacts, a photo of each vaccination record, and your waivers signed. About five minutes.",
  },
  {
    title: "You stop chasing paperwork",
    body: "Your dashboard shows who is missing what. Reminders go out 30, 14 and 7 days before a vaccination expires, and again once it lapses.",
  },
];

const FEATURES = [
  {
    title: "Vaccination expiry tracking",
    body: "Rabies, distemper, bordetella or anything you add. Each record is up to date, expiring, expired or missing, worked out from the dates.",
  },
  {
    title: "Automatic email reminders",
    body: "30, 14 and 7 days out, and after expiry. Nobody gets the same reminder twice.",
  },
  {
    title: "E-signed waivers",
    body: "Typed-signature waivers with a timestamp, IP and a SHA-256 hash of the exact text signed. Edit a waiver and old signatures stay pinned to the version they signed.",
  },
  {
    title: "Photos from the camera",
    body: "Owners photograph the certificate from the vet. You verify it with one click.",
  },
  {
    title: "PDF intake packets",
    body: "Export a client's profile, records and signed waiver text as one PDF.",
  },
  {
    title: "Just the paperwork",
    body: "No booking, no payments, no point of sale. Only the part that actually costs you time.",
  },
];

export default function LandingPage() {
  return (
    <>
      <SiteHeader right={<AuthControls clerkConfigured={isClerkConfigured()} />} />
      <Shell width="wide" className="max-w-5xl">
        <main className="flex flex-1 flex-col gap-16 py-12">
          <section className="flex flex-wrap items-center gap-12">
            <div className="flex min-w-0 flex-1 basis-96 flex-col gap-5">
              <h1 className="display text-5xl sm:text-6xl">Every pet, on file.</h1>
              <p className="max-w-xl text-lg leading-relaxed text-mute">
                Send new clients one link. They fill in their pet&apos;s file, upload vaccine records and sign your
                agreement from their phone. You see who&apos;s cleared before they walk in.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                {site.signupsOpen ? (
                  <Link href="/sign-up" className={buttonVariants({ size: "lg" })}>
                    Set up your intake link
                  </Link>
                ) : (
                  <ComingSoon className={buttonVariants({ size: "lg", block: true })} side="top">
                    Set up your intake link
                  </ComingSoon>
                )}
                {site.signupsOpen && (
                  <Link href="/sign-in" className={buttonVariants({ variant: "outline", size: "lg" })}>
                    Sign in
                  </Link>
                )}
              </div>
              <p className="text-sm text-mute">
                For groomers, boarders, daycares and walkers. Works next to the booking app you already use.
              </p>
            </div>
            <HeroFile />
          </section>

          <section>
            <SectionLabel>How it works</SectionLabel>
            <ol className="grid gap-8 sm:grid-cols-3">
              {STEPS.map((step, index) => (
                <li key={step.title} className="flex flex-col gap-2 border-t-2 border-ink pt-4">
                  <p className="display text-[22px]">
                    {index + 1}. {step.title}
                  </p>
                  <p className="text-[15px] leading-relaxed text-mute">{step.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <SectionLabel>What&apos;s included</SectionLabel>
            <ul className="grid gap-3 sm:grid-cols-2">
              {FEATURES.map((feature) => (
                <li key={feature.title} className="sheet flex flex-col gap-1 p-5">
                  <p className="display text-[22px]">{feature.title}</p>
                  <p className="text-[15px] leading-relaxed text-mute">{feature.body}</p>
                </li>
              ))}
            </ul>
          </section>
        </main>
        <SiteFooter />
      </Shell>
    </>
  );
}
