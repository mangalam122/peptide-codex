import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { peptides, getPeptideBySlug } from "@/data/peptides";
import { getExperiencesByPeptideId } from "@/data/experiences";
import { getPapersByPeptideId } from "@/data/papers";
import EvidenceBar from "@/components/ui/EvidenceBar";
import Tag from "@/components/ui/Tag";
import PeptideDetailTabs from "./PeptideDetailTabs";
import { pubmedSearchUrl } from "@/lib/paperLinks";
import {
  JsonLd,
  generatePeptideJsonLd,
  generatePeptideFaqJsonLd,
  generateBreadcrumbJsonLd,
  generateOrganizationJsonLd,
} from "@/lib/seo";

const SITE_URL = "https://peptidecodex.info";

export function generateStaticParams() {
  return peptides.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const peptide = getPeptideBySlug(params.slug);
  if (!peptide) return { title: "Peptide Not Found" };

  const title = `${peptide.name} — Research, Experiences & Trends`;
  const description = `Everything about ${peptide.name}: simplified research summaries, real community experiences from Reddit & X, trending data, and evidence levels. The raw science database.`;
  const url = `${SITE_URL}/peptide/${peptide.slug}/`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Peptide Codex`,
      description: peptide.description.slice(0, 160),
      url,
      type: "article",
      images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Peptide Codex`,
      description: peptide.description.slice(0, 160),
      images: [`${SITE_URL}/og-image.png`],
    },
  };
}

/** Heuristic: convert the seeded evidenceLevels list into bar percentages. */
function evidencePercents(levels: string[]): {
  animal: number;
  human: number;
  community: number;
} {
  const has = (l: string) => levels.includes(l);
  return {
    animal: has("animal-study")
      ? 90
      : has("in-vitro")
      ? 60
      : has("human-trial")
      ? 70
      : 30,
    human:
      has("fda-approved") || has("meta-analysis")
        ? 95
        : has("human-trial")
        ? 70
        : has("animal-study")
        ? 25
        : 10,
    community: 75,
  };
}

function evidenceDescriptor(pct: number): string {
  if (pct >= 85) return "Very Strong";
  if (pct >= 65) return "Strong";
  if (pct >= 40) return "Emerging";
  if (pct >= 20) return "Limited";
  return "Sparse";
}

export default function PeptideDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const peptide = getPeptideBySlug(params.slug);
  if (!peptide) notFound();

  const experiences = getExperiencesByPeptideId(peptide.id);
  const papers = getPapersByPeptideId(peptide.id);
  const relatedPeptides = peptide.relatedPeptides
    .map((slug) => getPeptideBySlug(slug))
    .filter(Boolean);

  const breadcrumbs = [
    { name: "Home", url: SITE_URL },
    { name: "Peptides", url: `${SITE_URL}/peptides/` },
    { name: peptide.name, url: `${SITE_URL}/peptide/${peptide.slug}/` },
  ];

  const pcId = `PC-${String(peptide.id).padStart(3, "0")}`;
  const ev = evidencePercents(peptide.evidenceLevels);

  const specRows: Array<[string, string | number | undefined]> = [
    ["Category", peptide.category],
    ["Half-life", peptide.halfLife],
    ["Typical dose", peptide.dosageRange],
    ["Molecular weight", peptide.molecularWeight],
    ["Sequence", peptide.sequence],
    ["Status (US)", peptide.legalStatus.US],
  ];

  return (
    <div>
      <JsonLd data={generatePeptideJsonLd(peptide)} />
      <JsonLd data={generatePeptideFaqJsonLd(peptide)} />
      <JsonLd data={generateBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={generateOrganizationJsonLd()} />

      {/* Breadcrumb / back */}
      <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
        <Link href="/peptides/" className="hover:text-ink">
          &larr; All peptides
        </Link>
      </p>

      {/* Header band */}
      <header className="border-y-brutal border-ink py-8 md:py-10">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-red">
          {pcId} &middot; {peptide.category} &middot; {peptide.slug}
        </p>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
          <div>
            <h1 className="mb-2 font-mono text-display-lg font-bold leading-[1.0]">
              {peptide.name}
            </h1>
            {peptide.alsoKnownAs.length > 0 && (
              <p className="mb-4 font-serif text-xl italic text-accent-red md:text-2xl">
                {peptide.alsoKnownAs[0]}
              </p>
            )}
            {peptide.alsoKnownAs.length > 1 && (
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">
                Also: {peptide.alsoKnownAs.slice(1).join(" · ")}
              </p>
            )}
            {peptide.sequence && (
              <p className="font-mono text-[11px] italic text-ink-faint">
                {peptide.sequence}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5 lg:flex-col lg:items-end">
            {peptide.evidenceLevels.map((level) => (
              <Tag key={level} variant="outline" className="text-[10px]">
                {level.replace(/-/g, " ")}
              </Tag>
            ))}
          </div>
        </div>
      </header>

      {/* Two-column body */}
      <div className="grid grid-cols-1 gap-10 py-section lg:grid-cols-[1fr_320px] lg:gap-12">
        {/* LEFT — long-form */}
        <div className="min-w-0 space-y-section">
          <section>
            <p className="section-label mb-3">&sect; Overview</p>
            <p className="prose-body">{peptide.description}</p>
          </section>

          {peptide.mechanism && (
            <section>
              <p className="section-label mb-3">&sect; Mechanism</p>
              <p className="prose-body">{peptide.mechanism}</p>
            </section>
          )}

          {peptide.commonUses.length > 0 && (
            <section>
              <p className="section-label mb-3">&sect; Common Uses</p>
              <ul className="space-y-2">
                {peptide.commonUses.map((use) => (
                  <li
                    key={use}
                    className="prose-body border-b border-ink/10 pb-2 last:border-0"
                  >
                    &rarr; {use}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {peptide.sideEffects.length > 0 && (
            <section>
              <p className="section-label mb-3">&sect; Reported Side Effects</p>
              <ul className="space-y-2">
                {peptide.sideEffects.map((eff) => (
                  <li
                    key={eff}
                    className="prose-body border-b border-ink/10 pb-2 last:border-0"
                  >
                    &middot; {eff}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Existing tabs hold Research / Experiences / Trends */}
          <section>
            <p className="section-label mb-4">
              &sect; Research, Experiences & Trends
            </p>
            <PeptideDetailTabs
              peptide={peptide}
              experiences={experiences}
              papers={papers}
              relatedPeptides={relatedPeptides}
            />
          </section>

          {/* PubMed escape hatch */}
          <a
            href={pubmedSearchUrl(peptide.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-brutal-sm border-ink bg-paper-white px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors hover:bg-ink hover:text-paper"
          >
            View all {peptide.name} research on PubMed
            <ArrowUpRight className="h-3 w-3" strokeWidth={2.5} />
          </a>
        </div>

        {/* RIGHT — sticky rail */}
        <aside className="lg:sticky lg:top-20 lg:self-start lg:[--mt:5rem]">
          <div className="border-brutal-sm border-ink/30 bg-paper-white p-5">
            <p className="section-label mb-4">Specs</p>
            <table className="w-full text-[12px]">
              <tbody>
                {specRows.map(([label, value]) => (
                  <tr
                    key={label}
                    className="border-b border-ink/10 last:border-b-0"
                  >
                    <td className="w-[42%] py-2 pr-3 align-top font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                      {label}
                    </td>
                    <td className="break-words py-2 align-top font-mono text-[12px] font-bold">
                      {value || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 border-brutal-sm border-ink/30 bg-paper-white p-5">
            <p className="section-label mb-4">Evidence Strength</p>
            <EvidenceBar
              label="Animal Evidence"
              descriptor={evidenceDescriptor(ev.animal)}
              percent={ev.animal}
              delay={200}
            />
            <EvidenceBar
              label="Human Evidence"
              descriptor={evidenceDescriptor(ev.human)}
              percent={ev.human}
              delay={400}
            />
            <EvidenceBar
              label="Community Activity"
              descriptor={evidenceDescriptor(ev.community)}
              percent={ev.community}
              delay={600}
            />
          </div>

          <div className="mt-6 border-brutal-sm border-ink/30 bg-paper-white p-5">
            <p className="section-label mb-4">Quick Links</p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={pubmedSearchUrl(peptide.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft hover:text-ink"
                >
                  PubMed search
                  <ArrowUpRight
                    className="h-3 w-3 transition-transform group-hover:-translate-y-[1px] group-hover:translate-x-[1px]"
                    strokeWidth={2.5}
                  />
                </a>
              </li>
              <li>
                <a
                  href={`https://www.reddit.com/search/?q=${encodeURIComponent(
                    peptide.name
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft hover:text-ink"
                >
                  Reddit threads
                  <ArrowUpRight
                    className="h-3 w-3 transition-transform group-hover:-translate-y-[1px] group-hover:translate-x-[1px]"
                    strokeWidth={2.5}
                  />
                </a>
              </li>
              <li>
                <Link
                  href="/peptides/"
                  className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft hover:text-ink"
                >
                  Browse all peptides &rarr;
                </Link>
              </li>
            </ul>
          </div>

          <div className="disclaimer-box mt-6">
            <p className="font-bold uppercase">&#9888; Informational only</p>
            <p className="mt-1 text-[12px]">
              Not medical advice. Anecdotal reports unverified. Always consult a
              qualified clinician.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
