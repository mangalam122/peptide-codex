import type { Experience, Sentiment } from "./types";

/**
 * Trending score utilities — mirrors scripts/calculate_trends.py so UI can
 * recompute scores client-side if needed (e.g. "live" preview without a rebuild).
 *
 * Formula:
 *   trending_score = (mentions_7d / avg_mentions_30d) * sentiment_weight * recency_boost
 *
 * - recency_boost: 2× for posts within the last 48h, 1× otherwise
 * - sentiment_weight: positive=1.2, neutral=1.0, negative=0.8
 */

export const SENTIMENT_WEIGHTS: Record<Sentiment, number> = {
  positive: 1.2,
  neutral: 1.0,
  negative: 0.8,
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const RECENCY_WINDOW_MS = 48 * 60 * 60 * 1000;

export interface TrendingInputs {
  experiences: Experience[];
  now?: Date;
}

export interface TrendingResult {
  score: number;
  mentions7d: number;
  mentions30d: number;
  avgMentionsPerDay: number;
  percentChange: number;
}

export function calculateTrendingScore({
  experiences,
  now = new Date(),
}: TrendingInputs): TrendingResult {
  const nowMs = now.getTime();

  const mentions7d: Experience[] = [];
  const mentions30d: Experience[] = [];
  const mentionsPrev7d: Experience[] = []; // day 8-14

  for (const exp of experiences) {
    const ageMs = nowMs - new Date(exp.postedAt).getTime();
    const ageDays = ageMs / MS_PER_DAY;
    if (ageDays <= 7) mentions7d.push(exp);
    if (ageDays <= 30) mentions30d.push(exp);
    if (ageDays > 7 && ageDays <= 14) mentionsPrev7d.push(exp);
  }

  const avgMentionsPerDay = mentions30d.length / 30 || 0.0001;

  const weighted = mentions7d.reduce((sum, exp) => {
    const ageMs = nowMs - new Date(exp.postedAt).getTime();
    const boost = ageMs <= RECENCY_WINDOW_MS ? 2 : 1;
    const sentWeight = SENTIMENT_WEIGHTS[exp.sentiment] ?? 1;
    return sum + boost * sentWeight;
  }, 0);

  const score = (weighted / 7) / avgMentionsPerDay;

  const percentChange =
    mentionsPrev7d.length === 0
      ? mentions7d.length === 0
        ? 0
        : 100
      : ((mentions7d.length - mentionsPrev7d.length) / mentionsPrev7d.length) *
        100;

  return {
    score: Number.isFinite(score) ? score : 0,
    mentions7d: mentions7d.length,
    mentions30d: mentions30d.length,
    avgMentionsPerDay,
    percentChange: Math.round(percentChange * 10) / 10,
  };
}

/** Format a percent change number as a display string: "+23%" / "-5%" / "0%" */
export function formatPercentChange(pct: number): string {
  if (pct > 0) return `+${Math.round(pct)}%`;
  if (pct < 0) return `${Math.round(pct)}%`;
  return "0%";
}

/** Classify a trend direction from a percent change. */
export function trendDirection(pct: number): "up" | "down" | "flat" {
  if (pct > 2) return "up";
  if (pct < -2) return "down";
  return "flat";
}
