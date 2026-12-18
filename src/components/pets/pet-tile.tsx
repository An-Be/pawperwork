import { cn } from "@/lib/utils";

const TINTS: Record<string, string> = {
  dog: "bg-pet-dog",
  cat: "bg-pet-cat",
};

const SIZES = {
  sm: "size-11 text-lg",
  md: "size-12 text-xl",
  lg: "h-40 w-[140px] text-5xl",
} as const;

/**
 * The pet's face wherever a pet appears. Until pets have photos, it's the
 * pet's first initial on a species tint. Square-ish print with small corners,
 * never a circle: circles read as people's avatars.
 */
export function PetTile({
  name,
  species,
  size = "md",
  className,
}: {
  name: string;
  species: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-sm font-display text-ink",
        TINTS[species.trim().toLowerCase()] ?? "bg-pet-other",
        SIZES[size],
        className,
      )}
    >
      {initial}
    </span>
  );
}
