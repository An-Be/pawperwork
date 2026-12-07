import { Check } from "lucide-react";
import { STATUS_LABEL, type VaxStatus } from "@/lib/vax";
import { cn } from "@/lib/utils";

/**
 * Status stamp. Each status has its own shape as well as its own colour, so
 * colour is never the only signal: up to date is a check with no box,
 * expiring is a dashed box, expired and missing are solid boxes.
 */
const STYLES: Record<VaxStatus, string> = {
  EXPIRED: "border-2 border-alert px-2.5 py-1 text-alert",
  MISSING: "border-2 border-alert px-2.5 py-1 text-alert",
  EXPIRING: "border-2 border-dashed border-pending px-2.5 py-1 text-pending",
  VALID: "text-verified",
};

export function VaxStatusTag({ status, className }: { status: VaxStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xs text-[13px] font-bold leading-4",
        STYLES[status],
        className,
      )}
    >
      {status === "VALID" ? <Check aria-hidden="true" className="size-4" strokeWidth={2.6} /> : null}
      {STATUS_LABEL[status]}
    </span>
  );
}
