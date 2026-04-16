import { TrustTier } from "@/lib/types";

const trustStyles: Record<TrustTier, string> = {
  expert: "border-accent-red text-accent-red stamp-badge",
  trusted: "bg-accent-lime text-ink badge-brutal",
  community: "border-ink text-ink badge-brutal",
};

const trustLabels: Record<TrustTier, string> = {
  expert: "EXPERT",
  trusted: "TRUSTED",
  community: "COMMUNITY",
};

export default function TrustBadge({ tier }: { tier: TrustTier }) {
  return (
    <span className={trustStyles[tier]}>{trustLabels[tier]}</span>
  );
}
