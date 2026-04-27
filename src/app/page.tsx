import Link from "next/link";
import { peptides, getTrendingPeptides } from "@/data/peptides";
import { papers } from "@/data/papers";
import PeptideCard from "@/components/cards/PeptideCard";
import PaperCard from "@/components/cards/PaperCard";
import SearchBar from "@/components/ui/SearchBar";
import Ticker from "@/components/layout/Ticker";
import { cn } from "@/lib/utils";
import {
  JsonLd,
  generateWebsiteJsonLd,
  generateOrganizationJsonLd,
} from "@/lib/seo";

export default function HomePage() {
  const trending = getTrendingPeptides(8);
  const featured = peptides[0];
  const recentPapers = papers.slice(0, 5);
  const tickerNames = peptides.slice(0, 16).map((p) => p.name);

  const totalExperiences = peptides.reduce(
    (sum, p) => sum + p.experienceCount,
    0
  );

  const metaRows: Array<[string, string, boolean]> = [
    ["Compounds", String(peptides.length), true],
    ["Research Papers", `${papers.length}+`, false],
    ["Categories", "8", false],
    ["Last Updated", "Apr 2026", false],
    ["Status", "MVP Live", true],
  ];

  return (
    <div>
      <JsonLd data={generateWebsiteJsonLd()} />
      <JsonLd data={generateOrganizationJsonLd()} />

      {/* Ticker — sits flush at top, crosses gutter intentionally */}
      <div className="-mx-5 mb-section md:-mx-gutter">
        <Ticker items={tickerNames} />
      </div>

      {/* Hero */}
      <section className="border-b border-ink/15 pb-section">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_320px] md:gap-12">
          <div>
            <p className="hero-eyebrow text-eyebrow uppercase font-bold text-accent-red mb-5">
              Research Database &middot; Est. 2025 &middot; peptidecodex.com
            </p>
            <h1 className="hero-title mb-6 font-mono text-display-xl font-bold">
              The Open
              <br />
              <span className="text-accent-red">Peptide</span>
              <br />
              Reference.
            </h1>
            <p className="hero-body prose-body max-w-xl">
              An independent archive of {peptides.length} peptides — indexed by
              category, graded by evidence, linked to original research, and
              translated into plain English. Updated daily from the community
              and the scientific literature.
            </p>
            <div className="hero-body mt-8 max-w-xl">
              <SearchBar peptides={peptides} />
            </div>
            <div className="hero-body mt-6 flex flex-wrap gap-3">
              <Link
                href="/peptides/"
                className="inline-flex items-center gap-1.5 border border-ink bg-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-paper transition-colors hover:bg-accent-red hover:border-accent-red"
              >
                Browse the codex &rarr;
              </Link>
              <Link
                href="/learn/"
                className="inline-flex items-center gap-1.5 border border-ink/20 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-soft transition-colors hover:border-ink hover:text-ink"
              >
                What are peptides?
              </Link>
            </div>
          </div>

          <aside className="hero-meta border-brutal-sm border-ink/30 bg-paper-white p-6">
            {metaRows.map(([label, value, accent], i) => (
              <div
                key={label}
                className={cn(
                  "flex items-center justify-between py-2.5",
                  i < metaRows.length - 1 && "border-b border-ink/15"
                )}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                  {label}
                </span>
                <span
                  className={cn(
                    "font-mono text-sm font-bold",
                    accent && "text-accent-red"
                  )}
                >
                  {value}
                </span>
              </div>
            ))}
            <div className="mt-4 border-t border-ink/15 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                Total community reports
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-accent-red">
                {totalExperiences.toLocaleString()}
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Trending This Week — horizontal scroll row */}
      <section className="py-section">
        <div className="mb-6 flex items-baseline justify-between">
          <p className="section-label">&sect; Trending This Week</p>
          <Link
            href="/trending/"
            className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft hover:text-ink"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-3 md:-mx-gutter md:px-gutter">
          {trending.map((p) => (
            <div key={p.slug} className="shrink-0">
              <PeptideCard peptide={p} variant="compact" />
            </div>
          ))}
        </div>
      </section>

      <div className="rule" />

      {/* Entry of the Week */}
      <section className="py-section">
        <p className="section-label mb-6">&sect; Entry of the Week</p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
              PC-{String(featured.id).padStart(3, "0")} &middot;{" "}
              {featured.category}
            </p>
            <h2 className="mb-2 font-mono text-display-md font-bold leading-[1.05]">
              {featured.name}
            </h2>
            {featured.alsoKnownAs[0] && (
              <p className="mb-5 font-serif text-lg italic text-accent-red">
                {featured.alsoKnownAs[0]}
              </p>
            )}
            <p className="prose-body mb-6">{featured.description}</p>
            <Link
              href={`/peptide/${featured.slug}/`}
              className="inline-flex items-center gap-1.5 border border-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              Read full entry &rarr;
            </Link>
          </div>

          <div className="border-brutal-sm border-ink/30 bg-paper-white p-6">
            <p className="section-label mb-4">Quick Facts</p>
            <dl className="space-y-3 text-[13px]">
              <div className="flex justify-between gap-4 border-b border-ink/15 pb-2">
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                  Half-life
                </dt>
                <dd className="text-right font-mono font-bold">
                  {featured.halfLife}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-ink/15 pb-2">
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                  Experiences
                </dt>
                <dd className="text-right font-mono font-bold">
                  {featured.experienceCount}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-ink/15 pb-2">
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                  Papers
                </dt>
                <dd className="text-right font-mono font-bold">
                  {featured.paperCount}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                  Common uses
                </dt>
                <dd className="prose-body text-[13px]">
                  {featured.commonUses.slice(0, 3).join(" &middot; ")}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="rule" />

      {/* Recent Research */}
      <section className="py-section">
        <div className="mb-6 flex items-baseline justify-between">
          <p className="section-label">&sect; Recent Research</p>
          <Link
            href="/peptides/"
            className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft hover:text-ink"
          >
            View all papers &rarr;
          </Link>
        </div>
        <ul className="border-t border-ink/15">
          {recentPapers.map((paper) => (
            <PaperCard key={paper.id} paper={paper} variant="compact" />
          ))}
        </ul>
      </section>

      {/* Browse band */}
      <section className="-mx-5 mt-section border-y-brutal border-ink bg-ink py-section md:-mx-gutter">
        <div className="mx-auto max-w-6xl px-5 md:px-gutter">
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent-lime">
            The Codex
          </p>
          <h2 className="mt-3 font-mono text-display-md font-bold text-paper">
            Browse all {peptides.length} compounds.
          </h2>
          <p className="prose-body mt-3 max-w-xl text-paper/70">
            Filter by category, sort by evidence, trending, or community
            activity. One entry at a time — honest about what we know and what
            we don&apos;t.
          </p>
          <Link
            href="/peptides/"
            className="mt-6 inline-flex items-center gap-1.5 border border-paper bg-transparent px-5 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-paper transition-colors hover:bg-paper hover:text-ink"
          >
            Open the catalogue &rarr;
          </Link>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="disclaimer-box mt-section">
        <p className="font-bold uppercase">
          &#9888; CLASSIFIED — FOR INFORMATIONAL PURPOSES ONLY
        </p>
        <p className="mt-1">
          This is not medical advice. Consult a healthcare professional before
          making any health decisions.
        </p>
      </div>
    </div>
  );
}
