import type { Paper } from "./types";

export type OfficialLink = {
  label: "DOI" | "PubMed" | "PMC Full Text" | "Journal" | "Source";
  url: string;
  primary?: boolean;
};

/**
 * Builds canonical external links for a paper from whichever identifiers are
 * available. The first available ID in priority order (DOI > PubMed > PMC)
 * becomes the primary link; the rest are secondary.
 *
 * If no identifiers exist but a sourceUrl is set, that becomes the single
 * primary link. If nothing is available, returns an empty array.
 */
export function getOfficialLinks(paper: Paper): OfficialLink[] {
  const links: OfficialLink[] = [];

  if (paper.doi) {
    links.push({
      label: "DOI",
      url: `https://doi.org/${paper.doi}`,
      primary: true,
    });
  }

  if (paper.pubmedId) {
    links.push({
      label: "PubMed",
      url: `https://pubmed.ncbi.nlm.nih.gov/${paper.pubmedId}/`,
      primary: !paper.doi,
    });
  }

  if (paper.pmcId) {
    links.push({
      label: "PMC Full Text",
      url: `https://www.ncbi.nlm.nih.gov/pmc/articles/${paper.pmcId}/`,
    });
  }

  if (paper.journalUrl) {
    links.push({ label: "Journal", url: paper.journalUrl });
  }

  if (links.length === 0 && paper.sourceUrl) {
    links.push({ label: "Source", url: paper.sourceUrl, primary: true });
  }

  return links;
}

/** Graceful fallback: always-works PubMed search URL for a peptide. */
export function pubmedSearchUrl(query: string): string {
  return `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(query)}`;
}
