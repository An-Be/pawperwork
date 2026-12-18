import type { InputHTMLAttributes, Ref } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const inputVariants = cva(
  "w-full rounded-md border-[1.5px] border-faint bg-sheet text-ink placeholder:text-faint disabled:bg-wash disabled:text-mute aria-invalid:border-alert",
  {
    variants: {
      variant: {
        // 16px on mobile so iOS Safari doesn't zoom on focus.
        // 16px everywhere: iOS Safari zooms on anything smaller.
        default: "h-12 px-3.5 text-base",
        // Big serif input for the one field a screen is about (names, titles, signatures).
        display: "h-14 rounded-none border-0 border-b-2 border-ink bg-transparent px-0.5 font-display text-2xl",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export type InputProps = InputHTMLAttributes<HTMLInputElement> &
  VariantProps<typeof inputVariants> & { ref?: Ref<HTMLInputElement> };

export function Input({ className, variant, ...props }: InputProps) {
  return <input className={cn(inputVariants({ variant }), className)} {...props} />;
}
