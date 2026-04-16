import Fuse, { type IFuseOptions } from "fuse.js";
import type { Peptide } from "./types";

/**
 * Fuse.js search configuration for the peptide catalogue.
 *
 * Weighting rationale:
 *   - name / alsoKnownAs dominate (direct identifier hits)
 *   - category and commonUses are moderate (intent-based queries)
 *   - description is a broader fallback
 */
export const peptideFuseOptions: IFuseOptions<Peptide> = {
  includeScore: true,
  threshold: 0.35,
  ignoreLocation: true,
  minMatchCharLength: 2,
  keys: [
    { name: "name", weight: 0.4 },
    { name: "alsoKnownAs", weight: 0.25 },
    { name: "category", weight: 0.1 },
    { name: "commonUses", weight: 0.15 },
    { name: "description", weight: 0.1 },
  ],
};

export function buildPeptideIndex(peptides: Peptide[]): Fuse<Peptide> {
  return new Fuse(peptides, peptideFuseOptions);
}

export interface PeptideSearchHit {
  peptide: Peptide;
  score: number;
}

export function searchPeptides(
  index: Fuse<Peptide>,
  query: string,
  limit = 10
): PeptideSearchHit[] {
  const q = query.trim();
  if (q.length < 2) return [];
  return index
    .search(q, { limit })
    .map((r) => ({ peptide: r.item, score: r.score ?? 1 }));
}
