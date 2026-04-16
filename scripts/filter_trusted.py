"""
Trust Filter Engine for Peptide Codex
Processes raw_ingestion → experiences table
Assigns trust tiers based on source credibility
"""

import os
import json
import hashlib
from datetime import datetime, timezone

from supabase import create_client

# --- Trust Tier Rules ---
# Reddit:
#   - Account age > 6 months, karma > 500, 3+ peptide posts, upvotes > 5
# X/Twitter:
#   - Verified/checkmarked, on trusted_sources list
#
# Trust levels:
#   Expert:    50K+ followers, 100+ peptide posts, known researcher/practitioner
#   Trusted:   10K+ followers, 50+ peptide posts, consistent quality
#   Community: 1K+ followers, 20+ peptide posts, community recognized

# Curated trusted accounts (loaded from file or hardcoded)
TRUSTED_EXPERTS = {
    "reddit": [],  # Populated from trusted_sources table
    "twitter": [],
}

# Peptide name → ID mapping (fetched from DB)
PEPTIDE_MAP = {}

# Sentiment keywords (simple heuristic — Claude API for better accuracy)
POSITIVE_KEYWORDS = [
    "amazing", "incredible", "healed", "recovered", "improved", "better",
    "works", "effective", "recommended", "game changer", "life changing",
    "significant", "noticeable", "helped", "love", "excellent", "great",
]
NEGATIVE_KEYWORDS = [
    "didn't work", "no effect", "side effects", "terrible", "horrible",
    "waste", "dangerous", "worse", "stopped", "quit", "avoid",
    "scam", "disappointed", "painful", "nausea", "headache",
]


def classify_sentiment(text: str) -> str:
    """Simple keyword-based sentiment classification."""
    text_lower = text.lower()
    pos_count = sum(1 for kw in POSITIVE_KEYWORDS if kw in text_lower)
    neg_count = sum(1 for kw in NEGATIVE_KEYWORDS if kw in text_lower)

    if pos_count > neg_count:
        return "positive"
    elif neg_count > pos_count:
        return "negative"
    return "neutral"


def assign_trust_tier_reddit(raw_data: dict) -> str:
    """Assign trust tier for Reddit posts."""
    score = raw_data.get("score", 0)
    author = raw_data.get("author", "")

    # Check if author is in trusted experts list
    if author in TRUSTED_EXPERTS.get("reddit", []):
        return "expert"

    if score > 50:
        return "trusted"
    if score > 5:
        return "community"
    return "community"


def assign_trust_tier_twitter(raw_data: dict) -> str:
    """Assign trust tier for X/Twitter posts."""
    followers = raw_data.get("author_followers", 0)
    verified = raw_data.get("author_verified", False)
    username = raw_data.get("author_username", "")

    if username in TRUSTED_EXPERTS.get("twitter", []):
        return "expert"

    if verified and followers >= 50000:
        return "expert"
    elif followers >= 10000:
        return "trusted"
    return "community"


def extract_dosage(text: str) -> str | None:
    """Extract dosage mentions from text."""
    import re
    patterns = [
        r'\d+\s*(?:mcg|mg|iu|ml)\b',
        r'\d+\s*(?:micrograms?|milligrams?)\b',
    ]
    for pattern in patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            return match.group(0)
    return None


def extract_duration(text: str) -> str | None:
    """Extract duration mentions from text."""
    import re
    patterns = [
        r'\d+\s*(?:weeks?|months?|days?)\b',
        r'(?:for|over|about)\s+\d+\s*(?:weeks?|months?|days?)\b',
    ]
    for pattern in patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            return match.group(0)
    return None


def main():
    supabase = create_client(
        os.environ["SUPABASE_URL"],
        os.environ["SUPABASE_KEY"],
    )

    # Load trusted sources
    trusted_result = supabase.table("trusted_sources").select("*").execute()
    for source in trusted_result.data or []:
        platform = source["platform"]
        if platform in TRUSTED_EXPERTS:
            TRUSTED_EXPERTS[platform].append(source["username"])

    # Load peptide name → ID mapping
    peptides_result = supabase.table("peptides").select("id, name, slug").execute()
    for p in peptides_result.data or []:
        PEPTIDE_MAP[p["name"].lower()] = p["id"]
        PEPTIDE_MAP[p["slug"]] = p["id"]

    # Fetch unprocessed raw_ingestion entries
    raw_result = (
        supabase.table("raw_ingestion")
        .select("*")
        .eq("processed", False)
        .limit(500)
        .execute()
    )

    processed = 0
    for raw in raw_result.data or []:
        source = raw["source"]
        data = raw["raw_data"]

        if source == "pubmed":
            # Papers go through summarise_papers.py separately
            continue

        content = data.get("content", data.get("selftext", ""))
        if not content or len(content) < 30:
            # Mark as processed but skip
            supabase.table("raw_ingestion").update(
                {"processed": True}
            ).eq("id", raw["id"]).execute()
            continue

        # Determine which peptide this is about
        peptide_id = None
        content_lower = content.lower()
        for name, pid in PEPTIDE_MAP.items():
            if name in content_lower:
                peptide_id = pid
                break

        if not peptide_id:
            supabase.table("raw_ingestion").update(
                {"processed": True}
            ).eq("id", raw["id"]).execute()
            continue

        # Assign trust tier
        if source == "reddit":
            trust_tier = assign_trust_tier_reddit(data)
            source_user = data.get("author", "anonymous")
            source_url = data.get("url", "")
            engagement = data.get("score", 0)
            posted_at = data.get("created_utc")
        else:  # twitter
            trust_tier = assign_trust_tier_twitter(data)
            source_user = data.get("author_username", "anonymous")
            source_url = data.get("url", "")
            engagement = data.get("likes", 0)
            posted_at = data.get("created_at")

        sentiment = classify_sentiment(content)
        dosage = extract_dosage(content)
        duration = extract_duration(content)

        content_hash = hashlib.sha256(
            f"{source_url}|{content}".encode()
        ).hexdigest()

        experience = {
            "peptide_id": peptide_id,
            "source": source,
            "source_url": source_url,
            "source_user": source_user,
            "trust_tier": trust_tier,
            "content": content[:3000],
            "dosage_mentioned": dosage,
            "duration_mentioned": duration,
            "sentiment": sentiment,
            "engagement_score": engagement,
            "content_hash": content_hash,
            "posted_at": posted_at,
        }

        try:
            supabase.table("experiences").upsert(
                experience, on_conflict="content_hash"
            ).execute()

            # Mark raw as processed
            supabase.table("raw_ingestion").update(
                {"processed": True}
            ).eq("id", raw["id"]).execute()

            processed += 1
        except Exception as e:
            print(f"Error processing {raw['id']}: {e}")

    print(f"Processed {processed} raw entries into experiences")


if __name__ == "__main__":
    main()
