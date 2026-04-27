import { Metadata } from "next";
import { JsonLd, generateOrganizationJsonLd, generateBreadcrumbJsonLd } from "@/lib/seo";

const SITE_URL = "https://peptidecodex.info";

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
    <div>
      <JsonLd data={generateOrganizationJsonLd()} />
      <JsonLd data={generateBreadcrumbJsonLd(breadcrumbs)} />

      {/* Header */}
      <section className="border-b border-ink/15 pb-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-red">
          Colophon &middot; Methodology &middot; Disclaimers
        </p>
        <h1 className="mb-4 font-mono text-display-lg font-bold leading-[1.0]">
          About the Codex.
        </h1>
        <p className="prose-body max-w-2xl">
          A community-driven peptide reference. We aggregate experiences from
          Reddit and X, simplify research papers for non-scientific readers, and
          track community attention across the internet. No sponsors, no
          affiliate links — just raw data, presented honestly.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-10 py-section lg:grid-cols-[1fr_320px] lg:gap-12">
        {/* LEFT */}
        <div className="min-w-0 space-y-section">
          <section>
            <p className="section-label mb-3">&sect; What is this?</p>
            <p className="prose-body">
              Peptide Codex is built for curious readers — biohackers, athletes,
              clinicians, students. We pull together what the community is
              saying with what the literature actually shows, and present them
              side-by-side so you can decide what to trust.
            </p>
          </section>

          <section>
            <p className="section-label mb-3">&sect; Methodology</p>
            <dl className="space-y-3">
              <div className="border-b border-ink/10 pb-3">
                <dt className="mb-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
                  Data sources
                </dt>
                <dd className="prose-body">
                  Reddit (r/Peptides, r/SARMs, r/Biohackers), X/Twitter
                  (curated accounts), PubMed (research papers).
                </dd>
              </div>
              <div className="border-b border-ink/10 pb-3">
                <dt className="mb-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
                  Update frequency
                </dt>
                <dd className="prose-body">
                  Daily automated pipeline: scrape → filter → enrich → rebuild.
                </dd>
              </div>
              <div className="border-b border-ink/10 pb-3">
                <dt className="mb-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
                  Trending score
                </dt>
                <dd className="prose-body font-mono text-[12px]">
                  (mentions_7d / avg_mentions_30d) × sentiment_weight ×
                  recency_boost
                </dd>
              </div>
              <div>
                <dt className="mb-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
                  Paper summaries
                </dt>
                <dd className="prose-body">
                  Research papers are summarised with AI assistance and human
                  review. Summaries are simplified for accessibility — always
                  read the original paper for full context.
                </dd>
              </div>
            </dl>
          </section>

          <section>
            <p className="section-label mb-3">&sect; Trust system</p>
            <div className="space-y-3">
              {[
                {
                  tier: "Expert",
                  style: "border-accent-red text-accent-red",
                  criteria:
                    "Verified account, 50K+ followers, 100+ peptide posts, known researcher or practitioner.",
                },
                {
                  tier: "Trusted",
                  style: "bg-accent-lime text-ink",
                  criteria:
                    "10K+ followers, 50+ peptide posts, consistent quality content.",
                },
                {
                  tier: "Community",
                  style: "border-ink text-ink",
                  criteria:
                    "1K+ followers, 20+ peptide posts, community recognised.",
                },
              ].map((item) => (
                <div
                  key={item.tier}
                  className="flex items-start gap-3 border-b border-ink/10 pb-3 last:border-0"
                >
                  <span className={`badge-brutal shrink-0 ${item.style}`}>
                    {item.tier}
                  </span>
                  <p className="prose-body">{item.criteria}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT — sidebar */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="border-brutal-sm border-ink/30 bg-paper-white p-5">
            <p className="section-label mb-4">At a glance</p>
            <ul className="space-y-2.5 font-mono text-[12px]">
              <li className="flex justify-between border-b border-ink/10 pb-2">
                <span className="text-ink-faint">Status</span>
                <span className="font-bold">Live</span>
              </li>
              <li className="flex justify-between border-b border-ink/10 pb-2">
                <span className="text-ink-faint">Sponsors</span>
                <span className="font-bold">None</span>
              </li>
              <li className="flex justify-between border-b border-ink/10 pb-2">
                <span className="text-ink-faint">Affiliate links</span>
                <span className="font-bold">None</span>
              </li>
              <li className="flex justify-between">
                <span className="text-ink-faint">Selling anything</span>
                <span className="font-bold">No</span>
              </li>
            </ul>
          </div>

          <div className="disclaimer-box mt-6">
            <p className="font-bold uppercase">&#9888; Informational only</p>
            <p className="mt-2 text-[12px]">
              Not medical advice. User experiences are anecdotal and unverified.
              Research summaries are simplified — read original papers for
              context. Consult a qualified clinician before making any health
              decision.
            </p>
            <p className="mt-2 text-[12px]">
              Peptide Codex does not sell, endorse, or recommend any peptides
              or suppliers.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
