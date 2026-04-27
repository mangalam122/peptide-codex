import { Peptide } from "./types";

const SITE_URL = "https://peptidecodex.info";

// Organization schema — used on all pages
export function generateOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Peptide Codex",
    url: SITE_URL,
    logo: `${SITE_URL}/og-image.png`,
    description:
      "Community-driven peptide reference platform aggregating research, user experiences, and trending data.",
    sameAs: [],
  };
}

// Homepage: WebSite schema with SearchAction
export function generateWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Peptide Codex",
    url: SITE_URL,
    description:
      "Community-driven peptide database with research summaries, user experiences, and trending data.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/peptides/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

// Peptide pages: MedicalEntity
export function generatePeptideJsonLd(peptide: Peptide) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalEntity",
    name: peptide.name,
    alternateName: peptide.alsoKnownAs,
    description: peptide.description,
    url: `${SITE_URL}/peptide/${peptide.slug}/`,
    medicineSystem: "WesternConventional",
    relevantSpecialty: "Pharmacology",
  };
}

// Peptide pages: FAQPage with common questions
export function generatePeptideFaqJsonLd(peptide: Peptide) {
  const faqs = [
    {
      question: `What is ${peptide.name}?`,
      answer: peptide.description,
    },
    {
      question: `What is ${peptide.name} used for?`,
      answer: `${peptide.name} is commonly used for: ${peptide.commonUses.join(", ")}.`,
    },
    {
      question: `What are the side effects of ${peptide.name}?`,
      answer:
        peptide.sideEffects.length > 0
          ? `Known side effects include: ${peptide.sideEffects.join(", ")}.`
          : `No widely reported side effects are documented for ${peptide.name}.`,
    },
    {
      question: `What is the dosage range for ${peptide.name}?`,
      answer: `The commonly discussed dosage range is ${peptide.dosageRange}. This is for informational purposes only and is not medical advice.`,
    },
    {
      question: `What is the half-life of ${peptide.name}?`,
      answer: peptide.halfLife,
    },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

// Breadcrumb schema
export function generateBreadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// Learn page: Article + FAQPage
export function generateLearnArticleJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "What Are Peptides? — A Beginner's Guide",
    description:
      "Plain English guide to peptides: what they are, how they work, why people use them, and how to read the research.",
    url: `${SITE_URL}/learn/`,
    author: {
      "@type": "Organization",
      name: "Peptide Codex",
    },
    publisher: {
      "@type": "Organization",
      name: "Peptide Codex",
      url: SITE_URL,
    },
    datePublished: "2026-04-07",
    dateModified: new Date().toISOString().split("T")[0],
  };
}

// Helper to render JSON-LD script tag
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
