import Link from "next/link";
import { Peptide } from "@/lib/types";
import Badge from "@/components/ui/Badge";
import EvidenceTag from "@/components/ui/EvidenceTag";
import TrendIndicator from "@/components/ui/TrendIndicator";

export default function PeptideCard({ peptide }: { peptide: Peptide }) {
  return (
    <Link href={`/peptide/${peptide.slug}/`} className="block">
      <article className="card-brutal flex flex-col gap-3">
        <div>
          <Badge category={peptide.category} />
        </div>
        <h3 className="font-display text-base font-extrabold tracking-tight">
          {peptide.name}_
        </h3>
        <p className="line-clamp-2 text-sm text-ink-soft">
          {peptide.description}
        </p>
        <div className="flex flex-wrap gap-1">
          {peptide.evidenceLevels.slice(0, 3).map((level) => (
            <EvidenceTag key={level} level={level} />
          ))}
        </div>
        <div className="mt-auto border-t-brutal border-ink pt-3 font-mono text-xs text-ink-faint">
          <span>{peptide.experienceCount} exp</span>
          <span className="mx-2">&middot;</span>
          <span>{peptide.paperCount} papers</span>
          <span className="mx-2">&middot;</span>
          <TrendIndicator value={peptide.trendingScore} />
        </div>
      </article>
    </Link>
  );
}
