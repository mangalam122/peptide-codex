import type { Paper } from "@/lib/types";
import PaperOfficialLinks from "@/components/ui/PaperOfficialLinks";
import { cn } from "@/lib/utils";

interface PaperCardProps {
  paper: Paper;
  variant?: "default" | "compact";
}

/**
 * Maps the project's EvidenceLevel values ("fda-approved", "human-trial",
 * "animal-study", "in-vitro", "meta-analysis") to a short visible label and
 * a semantic border/text color.
 */
function evidenceStyle(level: Paper["evidenceLevel"]): {
  label: string;
  classes: string;
} {
  switch (level) {
    case "fda-approved":
      return {
        label: "FDA",
        classes: "border-positive text-positive",
      };
    case "human-trial":
      return {
        label: "Human",
        classes: "border-accent-red text-accent-red",
      };
    case "meta-analysis":
      return {
        label: "Meta",
        classes: "border-accent-purple text-accent-purple",
      };
    case "animal-study":
      return {
        label: "Animal",
        classes: "border-ink-faint text-ink-faint",
      };
    case "in-vitro":
    default:
      return {
        label: "In-vitro",
        classes: "border-ink/40 text-ink-soft",
      };
  }
}

export default function PaperCard({
  paper,
  variant = "default",
}: PaperCardProps) {
  const year = paper.publishedDate
    ? new Date(paper.publishedDate).getFullYear()
    : "—";
  const evidence = evidenceStyle(paper.evidenceLevel);

  if (variant === "compact") {
    return (
      <li className="grid grid-cols-[56px_1fr_auto] items-start gap-4 border-b border-ink/15 py-4 last:border-b-0 md:grid-cols-[72px_1fr_auto] md:gap-6 md:py-5">
        <div className="font-mono text-[24px] font-bold leading-none text-ink/25 md:text-[28px]">
          {year}
        </div>

        <div className="min-w-0">
          <h4 className="mb-1 font-body text-[14px] font-medium leading-[1.4]">
            {paper.title}
          </h4>
          <p className="mb-2 font-mono text-[11px] tracking-[0.04em] text-ink-faint">
            {paper.authors.slice(0, 2).join(", ")}
            {paper.authors.length > 2 && " et al."} &middot; {paper.journal}
          </p>
          <PaperOfficialLinks paper={paper} />
        </div>

        <span
          className={cn(
            "shrink-0 border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]",
            evidence.classes
          )}
        >
          {evidence.label}
        </span>
      </li>
    );
  }

  // Default variant — full card with plain-English panel
  return (
    <article className="border-brutal-sm border-ink/20 bg-paper-white p-5 md:p-6">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="font-body text-[15px] font-medium leading-snug">
          {paper.title}
        </h3>
        <span
          className={cn(
            "shrink-0 border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]",
            evidence.classes
          )}
        >
          {evidence.label}
        </span>
      </div>

      <p className="mb-4 font-mono text-[11px] tracking-[0.04em] text-ink-faint">
        {paper.journal} &middot; {year}
        {paper.authors.length > 0 &&
          ` · ${paper.authors.slice(0, 2).join(", ")}${
            paper.authors.length > 2 ? " et al." : ""
          }`}
      </p>

      <div className="mb-4 border-l-2 border-accent-lime bg-accent-lime/10 p-4">
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-ink-faint">
          In Plain English
        </p>
        <p className="prose-body text-[14px]">{paper.plainSummary}</p>
        {paper.keyFindings.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {paper.keyFindings.map((finding, i) => (
              <li key={i} className="prose-body text-[13px]">
                &rarr; {finding}
              </li>
            ))}
          </ul>
        )}
        {paper.limitations.length > 0 && (
          <div className="mt-3 border-t border-ink/15 pt-2.5">
            <p className="mb-1 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-ink-faint">
              Limitations
            </p>
            {paper.limitations.map((lim, i) => (
              <p key={i} className="prose-body text-[12.5px]">
                &bull; {lim}
              </p>
            ))}
          </div>
        )}
      </div>

      <PaperOfficialLinks paper={paper} />
    </article>
  );
}
