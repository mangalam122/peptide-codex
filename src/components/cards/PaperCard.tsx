import { Paper } from "@/lib/types";
import EvidenceTag from "@/components/ui/EvidenceTag";

export default function PaperCard({ paper }: { paper: Paper }) {
  return (
    <article className="card-brutal flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-sm font-extrabold leading-tight">
          {paper.title}
        </h3>
        <EvidenceTag level={paper.evidenceLevel} />
      </div>

      <p className="font-mono text-xs text-ink-faint">
        {paper.journal} &middot; {paper.publishedDate}
      </p>

      <div className="border-brutal border-accent-lime bg-accent-lime/10 p-3">
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-ink-faint">
          In Plain English
        </p>
        <p className="text-sm text-ink-soft">{paper.plainSummary}</p>
        {paper.keyFindings.length > 0 && (
          <ul className="mt-2 space-y-1">
            {paper.keyFindings.map((finding, i) => (
              <li key={i} className="text-xs text-ink-soft">
                &#8594; {finding}
              </li>
            ))}
          </ul>
        )}
        {paper.limitations.length > 0 && (
          <div className="mt-2 border-t border-ink-faint/30 pt-2">
            <p className="font-mono text-[10px] font-bold uppercase text-ink-faint">
              Limitations
            </p>
            {paper.limitations.map((lim, i) => (
              <p key={i} className="text-xs text-ink-faint">
                &#8226; {lim}
              </p>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-ink-faint">
        <span>
          {paper.authors.length > 2
            ? `${paper.authors[0]} et al.`
            : paper.authors.join(", ")}
        </span>
        {paper.doi && (
          <a
            href={`https://doi.org/${paper.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-blue underline"
          >
            DOI
          </a>
        )}
      </div>
    </article>
  );
}
