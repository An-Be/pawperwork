import type { ButtonHTMLAttributes, Ref } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Exported so links can look like buttons without a wrapper:
 * <Link href="/x" className={buttonVariants({ variant: "outline" })}>Go</Link>
 */
export const buttonVariants = cva(
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-md border font-sans font-semibold transition-colors disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40",
  {
    variants: {
      variant: {
        primary: "border-ink bg-ink text-sheet hover:bg-ink/90 active:bg-ink",
        outline: "border-faint bg-transparent text-ink hover:bg-wash active:bg-rule",
        /** The one green button: marking an uploaded record as checked. */
        verify: "border-verified bg-verified text-sheet hover:brightness-110",
        ghost: "border-transparent bg-transparent text-ink underline underline-offset-4 hover:text-mute",
      },
      size: {
        /** The bottom-of-screen action on phones. */
        lg: "h-[54px] rounded-lg px-6 text-base",
        md: "h-11 px-4 text-[15px]",
        sm: "h-9 px-3 text-sm",
        icon: "size-11 p-0",
      },
      block: { true: "w-full" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { ref?: Ref<HTMLButtonElement> };

export function Button({ className, variant, size, block, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size, block }), className)} {...props} />;
}
