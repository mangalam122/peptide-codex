import Link from "next/link";
import { peptides } from "@/data/peptides";
import { papers } from "@/data/papers";

const FOOTER_NAV = [
  { label: "ALL PEPTIDES", href: "/peptides/" },
  { label: "TRENDING", href: "/trending/" },
  { label: "RESEARCH", href: "/peptides/" },
  { label: "LEARN", href: "/learn/" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-section border-t-brutal border-ink bg-paper-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-12 md:grid-cols-3 md:gap-8 md:px-gutter">
        <div>
          <p className="mb-3 font-mono text-[13px] font-bold tracking-[0.12em]">
            PEPTIDE<span className="text-accent-red">_</span>CODEX
          </p>
          <p className="prose-body max-w-xs text-[13px]">
            Independent research archive. Community reports, peer-reviewed
            papers, and plain-English summaries — since 2025.
          </p>
        </div>

        <div>
          <p className="section-label mb-4">DATABASE</p>
          <ul className="space-y-2.5">
            {FOOTER_NAV.map((item) => (
              <li key={item.href + item.label}>
                <Link
                  href={item.href}
                  className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="section-label mb-4">LEGAL</p>
          <p className="prose-body text-[13px]">
            Not medical advice. User experiences are anecdotal. Research
            summaries are simplified — always read the original paper.{" "}
            <Link
              href="/about/"
              className="text-ink underline decoration-accent-lime decoration-2 underline-offset-2"
            >
              Read the full disclaimer &rarr;
            </Link>
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl border-t border-ink/15 px-5 py-4 md:px-gutter">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
          &copy; {year} &middot; peptidecodex.info &middot; {peptides.length}{" "}
          compounds &middot; {papers.length}+ papers &middot; Updated daily
        </p>
      </div>
    </footer>
  );
}
