import Link from "next/link";
import { Peptide } from "@/lib/types";
import Tag from "@/components/ui/Tag";
import { cn } from "@/lib/utils";

interface PeptideCardProps {
  peptide: Peptide;
  variant?: "default" | "compact";
}

export default function PeptideCard({
  peptide,
  variant = "default",
}: PeptideCardProps) {
  const pcId = `PC-${String(peptide.id).padStart(3, "0")}`;
  const trendDelta =
    peptide.trendingScore >= 0
      ? `+${Math.round(peptide.trendingScore)}%`
      : `${Math.round(peptide.trendingScore)}%`;

  if (variant === "compact") {
    return (
      <Link
        href={`/peptide/${peptide.slug}/`}
        className="group relative block w-[260px] overflow-hidden border-brutal-sm border-ink/20 bg-paper-white p-4 transition-colors hover:bg-paper"
      >
        <span className="absolute left-0 top-0 h-full w-0 bg-accent-red transition-[width] duration-150 group-hover:w-[3px]" />
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
          {pcId} &middot; {peptide.category}
        </p>
        <h3 className="mb-1 font-mono text-[18px] font-bold leading-[1.15] tracking-tight">
          {peptide.name}
        </h3>
        {peptide.alsoKnownAs[0] && (
          <p className="mb-3 truncate font-serif text-[13px] italic text-accent-red">
            {peptide.alsoKnownAs[0]}
          </p>
        )}
        <div className="border-t border-ink/15 pt-2.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
            {peptide.experienceCount} exp &middot; {peptide.paperCount} papers
            &middot;{" "}
            <span className="text-ink">{trendDelta}</span>
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/peptide/${peptide.slug}/`}
      className="group relative block overflow-hidden border-brutal-sm border-ink/20 bg-paper-white p-5 transition-colors hover:bg-paper md:p-6"
    >
      <span className="absolute left-0 top-0 h-full w-0 bg-accent-red transition-[width] duration-150 group-hover:w-[3px] group-active:w-[3px]" />

      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
        {pcId} &middot; {peptide.category}
      </p>

      <h3 className="mb-1 font-mono text-[22px] font-bold leading-[1.1] tracking-tight">
        {peptide.name}
      </h3>

      {peptide.alsoKnownAs[0] && (
        <p className="mb-4 font-serif text-[15px] italic text-accent-red">
          {peptide.alsoKnownAs[0]}
        </p>
      )}

      <p
        className={cn(
          "mb-5 line-clamp-2 md:line-clamp-3",
          "prose-body text-[13px]"
        )}
      >
        {peptide.description}
      </p>

      <div className="mb-5 flex flex-wrap gap-1.5">
        {peptide.trendingScore > 20 && (
          <Tag variant="highlight">Popular</Tag>
        )}
        {peptide.commonUses.slice(0, 3).map((use) => (
          <Tag key={use}>{use}</Tag>
        ))}
      </div>

      <div className="border-t border-ink/15 pt-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
          {peptide.experienceCount} exp &middot; {peptide.paperCount} papers
          &middot; <span className="text-ink">{trendDelta}</span>
        </p>
      </div>
    </Link>
  );
}
