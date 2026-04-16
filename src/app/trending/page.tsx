import { Metadata } from "next";
import { peptides, getTrendingPeptides } from "@/data/peptides";
import TrendIndicator from "@/components/ui/TrendIndicator";
import Badge from "@/components/ui/Badge";
import Link from "next/link";
import { JsonLd, generateOrganizationJsonLd, generateBreadcrumbJsonLd } from "@/lib/seo";

const SITE_URL = "https://peptidecodex.com";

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
  const totalMentions7d = peptides.reduce(
    (sum, p) => sum + p.mentionCount7d,
    0
  );
  const totalMentions30d = peptides.reduce(
    (sum, p) => sum + p.mentionCount30d,
    0
  );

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
    <div className="space-y-8">
      <JsonLd data={generateOrganizationJsonLd()} />
      <JsonLd data={generateBreadcrumbJsonLd(breadcrumbs)} />

      <div className="border-brutal border-ink bg-paper-white p-6">
        <div className="window-chrome -mx-6 -mt-6 mb-4">
          <div className="window-dot bg-accent-red" />
          <div className="window-dot bg-yellow-400" />
          <div className="window-dot bg-positive" />
          <span className="ml-2 font-mono text-xs text-ink-faint">
            trending_dashboard.analytics
          </span>
        </div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight">
          Trending Analytics_
        </h1>
        <p className="mt-1 text-sm text-ink-soft">
          What the peptide community is talking about this week.
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card-brutal text-center">
          <div className="font-mono text-3xl font-bold text-accent-red">
            {totalMentions7d.toLocaleString()}
          </div>
          <div className="mt-1 font-mono text-xs text-ink-faint uppercase">
            Total mentions (7d)
          </div>
        </div>
        <div className="card-brutal text-center">
          <div className="font-mono text-3xl font-bold">
            {totalMentions30d.toLocaleString()}
          </div>
          <div className="mt-1 font-mono text-xs text-ink-faint uppercase">
            Total mentions (30d)
          </div>
        </div>
        <div className="card-brutal text-center">
          <div className="font-mono text-3xl font-bold text-positive">
            {peptides.length}
          </div>
          <div className="mt-1 font-mono text-xs text-ink-faint uppercase">
            Peptides tracked
          </div>
        </div>
      </div>

      {/* Top Movers */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-brutal">
          <h2 className="section-heading mb-3 text-positive">
            &#8593; Top Risers
          </h2>
          <div className="space-y-2">
            {risers.map((p, i) => (
              <Link
                key={p.slug}
                href={`/peptide/${p.slug}/`}
                className="flex items-center gap-3 border-b border-ink-faint/20 pb-2 hover:bg-accent-lime/10 -mx-2 px-2 py-1"
              >
                <span className="font-mono text-sm font-bold text-ink-faint w-6">
                  {i + 1}.
                </span>
                <Badge category={p.category} />
                <span className="font-display text-sm font-extrabold flex-1">
                  {p.name}
                </span>
                <TrendIndicator value={p.trendingScore} />
              </Link>
            ))}
          </div>
        </div>

        <div className="card-brutal">
          <h2 className="section-heading mb-3 text-negative">
            &#8595; Least Active
          </h2>
          <div className="space-y-2">
            {fallers.map((p, i) => (
              <Link
                key={p.slug}
                href={`/peptide/${p.slug}/`}
                className="flex items-center gap-3 border-b border-ink-faint/20 pb-2 hover:bg-accent-lime/10 -mx-2 px-2 py-1"
              >
                <span className="font-mono text-sm font-bold text-ink-faint w-6">
                  {i + 1}.
                </span>
                <Badge category={p.category} />
                <span className="font-display text-sm font-extrabold flex-1">
                  {p.name}
                </span>
                <TrendIndicator value={p.trendingScore} />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* All Peptides Ranked */}
      <div className="card-brutal">
        <h2 className="section-heading mb-3">All Peptides by Trend Score</h2>
        <div className="space-y-1">
          {topMovers.map((p) => (
            <Link
              key={p.slug}
              href={`/peptide/${p.slug}/`}
              className="flex items-center gap-3 py-1.5 hover:bg-accent-lime/10 -mx-2 px-2"
            >
              <span className="font-display text-sm font-extrabold w-32 truncate">
                {p.name}
              </span>
              <div className="flex-1 h-4 bg-paper border border-ink-faint/30">
                <div
                  className="h-full bg-accent-red"
                  style={{
                    width: `${(p.trendingScore / 55) * 100}%`,
                  }}
                />
              </div>
              <TrendIndicator value={p.trendingScore} />
              <span className="font-mono text-xs text-ink-faint w-20 text-right">
                {p.mentionCount7d} / 7d
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
