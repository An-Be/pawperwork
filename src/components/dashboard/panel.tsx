import type { ReactNode } from "react";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils";

/** One titled section of a dashboard or form screen: a serif heading over a paper sheet. */
export function Panel({
  title,
  aside,
  children,
  className,
}: {
  title: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section>
      <SectionLabel aside={aside}>
        {title}
      </SectionLabel>
      <div className={cn("sheet p-5", className)}>{children}</div>
    </section>
  );
}
