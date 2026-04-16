import { Metadata } from "next";
import { JsonLd, generateOrganizationJsonLd, generateBreadcrumbJsonLd } from "@/lib/seo";

const SITE_URL = "https://peptidecodex.com";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Peptide Codex: our methodology, data sources, trust system, and disclaimers.",
  alternates: { canonical: `${SITE_URL}/about/` },
  openGraph: {
    title: "About | Peptide Codex",
    description: "Our methodology, data sources, trust system, and disclaimers.",
    url: `${SITE_URL}/about/`,
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary",
    title: "About | Peptide Codex",
    description: "Our methodology, data sources, trust system, and disclaimers.",
  },
};

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", url: SITE_URL },
    { name: "About", url: `${SITE_URL}/about/` },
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
            about.txt
          </span>
        </div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight">
          About Peptide Codex_
        </h1>
      </div>

      <div className="card-brutal space-y-3">
        <h2 className="section-heading">What Is This?</h2>
        <p className="text-sm text-ink-soft">
          Peptide Codex is a community-driven peptide reference platform. We aggregate
          user experiences from Reddit and X (Twitter), simplify research papers for
          non-scientific readers, and track trending peptide popularity across the internet.
        </p>
        <p className="text-sm text-ink-soft">
          Think of it as the punk zine of peptide science. No corporate sponsors. No
          affiliate links. No selling anything. Just raw data, presented honestly.
        </p>
      </div>

      <div className="card-brutal space-y-3">
        <h2 className="section-heading">Methodology</h2>
        <div className="space-y-2 text-sm text-ink-soft">
          <p>
            <span className="font-bold text-ink">Data Sources:</span> Reddit
            (r/Peptides, r/SARMs, r/Biohackers), X/Twitter (curated accounts),
            and PubMed (research papers).
          </p>
          <p>
            <span className="font-bold text-ink">Update Frequency:</span> Daily
            automated pipeline. Scrape → Filter → Enrich → Rebuild.
          </p>
          <p>
            <span className="font-bold text-ink">Trending Score:</span>{" "}
            <code className="bg-paper px-1 font-mono text-xs">
              (mentions_7d / avg_mentions_30d) × sentiment_weight × recency_boost
            </code>
          </p>
          <p>
            <span className="font-bold text-ink">Paper Summaries:</span> Research
            papers are summarised using AI (Claude) with human review. Summaries
            are simplified for accessibility — always read the original paper for
            full context.
          </p>
        </div>
      </div>

      <div className="card-brutal space-y-3">
        <h2 className="section-heading">Trust System</h2>
        <div className="space-y-2">
          {[
            {
              tier: "Expert",
              style: "border-accent-red text-accent-red",
              criteria: "Verified account, 50K+ followers, 100+ peptide posts, known researcher/practitioner",
            },
            {
              tier: "Trusted",
              style: "bg-accent-lime text-ink",
              criteria: "10K+ followers, 50+ peptide posts, consistent quality content",
            },
            {
              tier: "Community",
              style: "border-ink text-ink",
              criteria: "1K+ followers, 20+ peptide posts, community recognized",
            },
          ].map((item) => (
            <div key={item.tier} className="flex items-start gap-3">
              <span className={`badge-brutal shrink-0 ${item.style}`}>
                {item.tier}
              </span>
              <p className="text-xs text-ink-soft">{item.criteria}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="disclaimer-box">
        <p className="font-bold uppercase">
          &#9888; CLASSIFIED — FOR INFORMATIONAL PURPOSES ONLY
        </p>
        <p className="mt-2">
          This is not medical advice. User experiences are anecdotal and
          unverified. Research summaries are simplified — read original papers for
          full context. Consult a healthcare professional before making any health
          decisions.
        </p>
        <p className="mt-2">
          Peptide Codex does not sell, endorse, or recommend any peptides or
          suppliers. We are a data aggregation platform providing information for
          educational purposes only.
        </p>
      </div>
    </div>
  );
}
