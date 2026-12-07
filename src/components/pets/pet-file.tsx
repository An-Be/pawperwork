import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * One pet's file: a paper sheet with a manila folder tab that names the pet.
 * The tab is the only large use of manila in the product, so use one per file.
 */
export function PetFile({
  tab,
  children,
  className,
  label,
}: {
  /** The pet's name; the tab reads "<name>'s file". */
  tab: string;
  children: ReactNode;
  className?: string;
  /** Accessible name for the section. Defaults to the tab text. */
  label?: string;
}) {
  const text = `${tab}'s file`;
  return (
    <section aria-label={label ?? text} className={cn("relative mt-7", className)}>
      <div className="label absolute -top-7 left-0 flex h-7 items-center rounded-t-md border border-b-0 border-manila-edge bg-manila px-3.5">
        {text}
      </div>
      <div className="rounded-md rounded-tl-none border border-manila-edge bg-sheet shadow-file">{children}</div>
    </section>
  );
}
