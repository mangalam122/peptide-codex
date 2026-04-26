export interface Peptide {
  id: string;
  name: string;
  slug: string;
  alsoKnownAs: string[];
  category: PeptideCategory;
  description: string;
  mechanism: string;
  commonUses: string[];
  dosageRange: string;
  halfLife: string;
  sideEffects: string[];
  legalStatus: Record<string, string>;
  trendingScore: number;
  mentionCount7d: number;
  mentionCount30d: number;
  experienceCount: number;
  paperCount: number;
  evidenceLevels: EvidenceLevel[];
  sequence?: string;
  molecularWeight?: number;
  relatedPeptides: string[];
}

export type PeptideCategory =
  | "regenerative"
  | "growth-hormone"
  | "nootropic"
  | "melanocortin"
  | "GLP-1"
  | "immune"
  | "longevity"
  | "metabolic"
  | "antimicrobial";

export type EvidenceLevel =
  | "fda-approved"
  | "human-trial"
  | "animal-study"
  | "in-vitro"
  | "meta-analysis";

export type TrustTier = "expert" | "trusted" | "community";

export type Sentiment = "positive" | "negative" | "neutral";

export type SourcePlatform = "reddit" | "twitter";

export interface Experience {
  id: string;
  peptideId: string;
  source: SourcePlatform;
  sourceUrl: string;
  sourceUser: string;
  trustTier: TrustTier;
  content: string;
  dosageMentioned?: string;
  durationMentioned?: string;
  sentiment: Sentiment;
  engagementScore: number;
  postedAt: string;
}

export interface Paper {
  id: string;
  peptideId: string;
  title: string;
  authors: string[];
  journal: string;
  publishedDate: string;
  doi?: string;
  pubmedId?: string;
  pmcId?: string;
  journalUrl?: string;
  evidenceLevel: EvidenceLevel;
  plainSummary: string;
  keyFindings: string[];
  limitations: string[];
  sourceUrl: string;
}

export interface TrustedSource {
  platform: SourcePlatform;
  username: string;
  displayName: string;
  tier: TrustTier;
  followerCount: number;
  peptidePostCount: number;
  verified: boolean;
  bio: string;
  profileUrl: string;
}

export interface PeptideAnalytics {
  peptideId: string;
  date: string;
  redditMentions: number;
  twitterMentions: number;
  pubmedNewPapers: number;
  pageViews: number;
}
