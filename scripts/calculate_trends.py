"""
Trending Score Calculator for Peptide Codex
Algorithm: trending_score = (mentions_7d / avg_mentions_30d) × sentiment_weight × recency_boost

- recency_boost: posts from last 48h count 2×
- sentiment_weight: positive=1.2, neutral=1.0, negative=0.8
- Normalised to percentage change vs previous 7-day period
"""

import os
from datetime import datetime, timedelta, timezone

from supabase import create_client

SENTIMENT_WEIGHTS = {
    "positive": 1.2,
    "neutral": 1.0,
    "negative": 0.8,
}


def main():
    supabase = create_client(
        os.environ["SUPABASE_URL"],
        os.environ["SUPABASE_KEY"],
    )

    now = datetime.now(timezone.utc)
    seven_days_ago = now - timedelta(days=7)
    thirty_days_ago = now - timedelta(days=30)
    forty_eight_hours_ago = now - timedelta(hours=48)

    # Get all peptides
    peptides = supabase.table("peptides").select("id, name, slug").execute()

    for peptide in peptides.data or []:
        pid = peptide["id"]
        name = peptide["name"]

        # Count mentions in last 7 days
        exp_7d = (
            supabase.table("experiences")
            .select("id, sentiment, posted_at", count="exact")
            .eq("peptide_id", pid)
            .gte("posted_at", seven_days_ago.isoformat())
            .execute()
        )
        mentions_7d = exp_7d.count or 0

        # Count mentions in last 30 days
        exp_30d = (
            supabase.table("experiences")
            .select("id", count="exact")
            .eq("peptide_id", pid)
            .gte("posted_at", thirty_days_ago.isoformat())
            .execute()
        )
        mentions_30d = exp_30d.count or 0

        # Average daily mentions over 30 days
        avg_mentions_30d = mentions_30d / 30 if mentions_30d > 0 else 1

        # Calculate sentiment weight (weighted average of recent sentiments)
        sentiment_sum = 0
        sentiment_count = 0
        for exp in exp_7d.data or []:
            weight = SENTIMENT_WEIGHTS.get(exp.get("sentiment", "neutral"), 1.0)

            # Recency boost: posts from last 48h count 2x
            posted_at = exp.get("posted_at")
            if posted_at:
                try:
                    post_time = datetime.fromisoformat(posted_at.replace("Z", "+00:00"))
                    if post_time >= forty_eight_hours_ago:
                        weight *= 2.0
                except (ValueError, TypeError):
                    pass

            sentiment_sum += weight
            sentiment_count += 1

        avg_sentiment_weight = (
            sentiment_sum / sentiment_count if sentiment_count > 0 else 1.0
        )

        # Calculate trending score
        if avg_mentions_30d > 0:
            trending_score = (mentions_7d / (avg_mentions_30d * 7)) * avg_sentiment_weight
            # Normalise to percentage
            trending_score = round((trending_score - 1) * 100, 1)
        else:
            trending_score = 0

        # Count total experiences and papers
        total_exp = (
            supabase.table("experiences")
            .select("id", count="exact")
            .eq("peptide_id", pid)
            .execute()
        )
        total_papers = (
            supabase.table("papers")
            .select("id", count="exact")
            .eq("peptide_id", pid)
            .execute()
        )

        # Update peptide record
        supabase.table("peptides").update({
            "trending_score": trending_score,
            "mention_count_7d": mentions_7d,
            "mention_count_30d": mentions_30d,
            "experience_count": total_exp.count or 0,
            "paper_count": total_papers.count or 0,
            "updated_at": now.isoformat(),
        }).eq("id", pid).execute()

        print(f"  {name}: score={trending_score}%, 7d={mentions_7d}, 30d={mentions_30d}")

        # Insert daily analytics
        today = now.strftime("%Y-%m-%d")
        reddit_mentions = (
            supabase.table("experiences")
            .select("id", count="exact")
            .eq("peptide_id", pid)
            .eq("source", "reddit")
            .gte("posted_at", seven_days_ago.isoformat())
            .execute()
        ).count or 0

        twitter_mentions = (
            supabase.table("experiences")
            .select("id", count="exact")
            .eq("peptide_id", pid)
            .eq("source", "twitter")
            .gte("posted_at", seven_days_ago.isoformat())
            .execute()
        ).count or 0

        supabase.table("peptide_analytics").upsert(
            {
                "peptide_id": pid,
                "date": today,
                "reddit_mentions": reddit_mentions,
                "twitter_mentions": twitter_mentions,
                "pubmed_new_papers": 0,
            },
            on_conflict="peptide_id,date",
        ).execute()

    print("\nTrending scores updated.")


if __name__ == "__main__":
    main()
