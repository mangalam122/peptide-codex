import { Metadata } from "next";
import { peptides, getTrendingPeptides } from "@/data/peptides";
import TrendIndicator from "@/components/ui/TrendIndicator";
import Badge from "@/components/ui/Badge";
import Link from "next/link";
import { JsonLd, generateOrganizationJsonLd, generateBreadcrumbJsonLd } from "@/lib/seo";

const SITE_URL = "https://peptidecodex.info";

export const metadata: Metadata = {
  title: "Trending Peptides — Analytics Dashboard",
  description:
    "See which peptides are trending this week. Real-time mention tracking from Reddit, X, and PubMed. The raw data on what the community is talking about.",
  alternates: { canonical: `${SITE_URL}/trending/` },
  openGraph: {
    title: "Trending Peptides — Analytics Dashboard | Peptide Codex",
    description: "See which peptides are trending this week across Reddit, X, and PubMed.",
    url: `${SITE_URL}/trending/`,
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trending Peptides | Peptide Codex",
    description: "See which peptides are trending this week across Reddit, X, and PubMed.",
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function TrendingPage() {
  const topMovers = getTrendingPeptides(10);
  const totalMentions7d = peptides.reduce((sum, p) => sum + p.mentionCount7d, 0);
  const totalMentions30d = peptides.reduce((sum, p) => sum + p.mentionCount30d, 0);

  const risers = [...peptides]
    .sort((a, b) => b.trendingScore - a.trendingScore)
    .slice(0, 5);
  const fallers = [...peptides]
    .sort((a, b) => a.trendingScore - b.trendingScore)
    .slice(0, 5);

  const breadcrumbs = [
    { name: "Home", url: SITE_URL },
    { name: "Trending", url: `${SITE_URL}/trending/` },
  ];

  return (
    <div>
      <JsonLd data={generateOrganizationJsonLd()} />
      <JsonLd data={generateBreadcrumbJsonLd(breadcrumbs)} />

      {/* Header */}
      <section className="border-b border-ink/15 pb-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-red">
          Signal &middot; Updated daily
        </p>
        <h1 className="mb-4 font-mono text-display-lg font-bold leading-[1.0]">
          Trending This Week.
        </h1>
        <p className="prose-body max-w-xl">
          What the peptide community is talking about right now. Mention counts
          from Reddit, X, and PubMed — sliced by 7-day momentum.
        </p>
      </section>

      {/* Stat row */}
      <section className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-3">
        {[
          {
            value: totalMentions7d.toLocaleString(),
            label: "Total mentions · 7d",
            accent: "text-accent-red",
          },
          {
            value: totalMentions30d.toLocaleString(),
            label: "Total mentions · 30d",
            accent: "text-ink",
          },
          {
            value: peptides.length.toString(),
            label: "Peptides tracked",
            accent: "text-positive",
          },
        ].map((s) => (
          <div
            key={s.label}
            className="border-brutal-sm border-ink/30 bg-paper-white p-5"
          >
            <div className={`font-mono text-3xl font-bold ${s.accent}`}>
              {s.value}
            </div>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
              {s.label}
            </p>
          </div>
        ))}
      </section>

      {/* Movers */}
      <section className="grid grid-cols-1 gap-6 py-section lg:grid-cols-2">
        <div className="border-brutal-sm border-ink/30 bg-paper-white p-5">
          <p className="section-label mb-4 text-positive">&#8593; Top risers</p>
          <ol className="space-y-1">
            {risers.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={`/peptide/${p.slug}/`}
                  className="-mx-2 flex items-center gap-3 border-b border-ink/10 px-2 py-2 transition-colors last:border-0 hover:bg-accent-lime/10"
                >
                  <span className="w-6 font-mono text-[11px] font-bold text-ink-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Badge category={p.category} />
                  <span className="flex-1 font-mono text-sm font-bold">
                    {p.name}
                  </span>
                  <TrendIndicator value={p.trendingScore} />
                </Link>
              </li>
            ))}
          </ol>
        </div>

        <div className="border-brutal-sm border-ink/30 bg-paper-white p-5">
          <p className="section-label mb-4 text-negative">&#8595; Least active</p>
          <ol className="space-y-1">
            {fallers.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={`/peptide/${p.slug}/`}
                  className="-mx-2 flex items-center gap-3 border-b border-ink/10 px-2 py-2 transition-colors last:border-0 hover:bg-accent-lime/10"
                >
                  <span className="w-6 font-mono text-[11px] font-bold text-ink-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Badge category={p.category} />
                  <span className="flex-1 font-mono text-sm font-bold">
                    {p.name}
                  </span>
                  <TrendIndicator value={p.trendingScore} />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Full ranking */}
      <section className="pb-section">
        <p className="section-label mb-4">&sect; All peptides by trend score</p>
        <div className="border-brutal-sm border-ink/30 bg-paper-white p-5">
          <div className="space-y-1">
            {topMovers.map((p) => (
              <Link
                key={p.slug}
                href={`/peptide/${p.slug}/`}
                className="-mx-2 flex items-center gap-3 px-2 py-2 transition-colors hover:bg-accent-lime/10"
              >
                <span className="w-32 truncate font-mono text-sm font-bold">
                  {p.name}
                </span>
                <div
                  className="h-[6px] flex-1"
                  style={{
                    background:
                      "color-mix(in srgb, var(--ink) 12%, transparent)",
                  }}
                >
                  <div
                    className="h-full bg-accent-red"
                    style={{ width: `${(p.trendingScore / 55) * 100}%` }}
                  />
                </div>
                <TrendIndicator value={p.trendingScore} />
                <span className="w-20 text-right font-mono text-[11px] text-ink-faint">
                  {p.mentionCount7d} / 7d
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
