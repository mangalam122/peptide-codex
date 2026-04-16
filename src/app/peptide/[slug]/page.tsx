import { Metadata } from "next";
import { notFound } from "next/navigation";
import { peptides, getPeptideBySlug } from "@/data/peptides";
import { getExperiencesByPeptideId } from "@/data/experiences";
import { getPapersByPeptideId } from "@/data/papers";
import Badge from "@/components/ui/Badge";
import EvidenceTag from "@/components/ui/EvidenceTag";
import TrendIndicator from "@/components/ui/TrendIndicator";
import PeptideDetailTabs from "./PeptideDetailTabs";
import {
  JsonLd,
  generatePeptideJsonLd,
  generatePeptideFaqJsonLd,
  generateBreadcrumbJsonLd,
  generateOrganizationJsonLd,
} from "@/lib/seo";

const SITE_URL = "https://peptidecodex.com";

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

  return (
    <div className="space-y-6">
      <JsonLd data={generatePeptideJsonLd(peptide)} />
      <JsonLd data={generatePeptideFaqJsonLd(peptide)} />
      <JsonLd data={generateBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={generateOrganizationJsonLd()} />

      {/* Header */}
      <div className="border-brutal border-ink bg-paper-white p-6">
        <div className="window-chrome -mx-6 -mt-6 mb-4">
          <div className="window-dot bg-accent-red" />
          <div className="window-dot bg-yellow-400" />
          <div className="window-dot bg-positive" />
          <span className="ml-2 font-mono text-xs text-ink-faint">
            {peptide.slug}.profile
          </span>
        </div>
        <div className="flex flex-wrap items-start gap-3">
          <Badge category={peptide.category} />
          <div className="flex flex-wrap gap-1">
            {peptide.evidenceLevels.map((level) => (
              <EvidenceTag key={level} level={level} />
            ))}
          </div>
        </div>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
          {peptide.name}_
        </h1>
        {peptide.alsoKnownAs.length > 0 && (
          <p className="mt-1 font-mono text-xs text-ink-faint">
            Also known as: {peptide.alsoKnownAs.join(", ")}
          </p>
        )}
        <p className="mt-3 max-w-3xl text-ink-soft">{peptide.description}</p>
        <div className="mt-4 flex items-center gap-4 font-mono text-sm">
          <span>
            <span className="font-bold">{peptide.experienceCount}</span>{" "}
            <span className="text-ink-faint">experiences</span>
          </span>
          <span className="text-ink-faint">&middot;</span>
          <span>
            <span className="font-bold">{peptide.paperCount}</span>{" "}
            <span className="text-ink-faint">papers</span>
          </span>
          <span className="text-ink-faint">&middot;</span>
          <TrendIndicator value={peptide.trendingScore} />
        </div>
      </div>

      {/* Tabbed Content */}
      <PeptideDetailTabs
        peptide={peptide}
        experiences={experiences}
        papers={papers}
        relatedPeptides={relatedPeptides}
      />

      {/* Disclaimer */}
      <div className="disclaimer-box">
        <p className="font-bold uppercase">
          &#9888; CLASSIFIED — FOR INFORMATIONAL PURPOSES ONLY
        </p>
        <p className="mt-1">
          This is not medical advice. User experiences are anecdotal and
          unverified. Consult a healthcare professional before making any health
          decisions.
        </p>
      </div>
    </div>
  );
}
