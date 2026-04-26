import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TagVariant = "default" | "highlight" | "outline";

interface TagProps {
  children: ReactNode;
  variant?: TagVariant;
  className?: string;
}

/**
 * Flat, non-tilted reference tag. Replaces the tilted badges used previously.
 * Tilt is reserved for TrustBadge stamps on ExperienceCards.
 */
export default function Tag({
  children,
  variant = "default",
  className,
}: TagProps) {
  return (
    <span
      className={cn(
        "inline-block border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]",
        variant === "default" && "border-ink/20 text-ink-soft",
        variant === "highlight" && "border-transparent bg-accent-lime text-ink",
        variant === "outline" && "border-ink text-ink",
        className
      )}
    >
      {children}
    </span>
  );
}
