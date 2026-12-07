import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { Mark } from "./mark";

/**
 * Full-width top bar: mark + serif wordmark on the left, nav or status on the
 * right, on a paper sheet with a hairline below.
 * Render it above the page's Shell, not inside it.
 */
export function SiteHeader({ right }: { right?: ReactNode }) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-rule bg-sheet px-4 py-3">
      <Link href="/" className="flex items-center gap-2 font-display text-xl">
        <Mark size={22} />
        {site.name}
      </Link>
      {right ? (
        <div className="flex items-center gap-4 text-sm text-mute">{right}</div>
      ) : null}
    </header>
  );
}
