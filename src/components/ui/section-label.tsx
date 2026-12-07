import type { ReactNode } from "react";

/**
 * A section heading in the serif display face, with an optional right-aligned aside.
 * (The template numbers its sections; Pawperwork doesn't: numbers read as robotic here.)
 */
export function SectionLabel({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-4">
      <h2 className="display text-[22px]">{children}</h2>
      {aside ? <span className="text-sm text-mute">{aside}</span> : null}
    </div>
  );
}
