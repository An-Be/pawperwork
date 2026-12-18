import type { Ref, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { ref?: Ref<HTMLTextAreaElement> };

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        "min-h-24 w-full rounded-md border-[1.5px] border-faint bg-sheet px-3.5 py-3 text-base leading-relaxed text-ink placeholder:text-faint",
        "disabled:bg-wash disabled:text-mute aria-invalid:border-alert",
        className,
      )}
      {...props}
    />
  );
}
