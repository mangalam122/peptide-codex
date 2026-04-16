"""
Reddit Scraper for Peptide Codex
Targets: r/Peptides, r/SARMs, r/Biohackers, r/MorePlatesMoreDates, r/PEDs
Uses PRAW (Python Reddit API Wrapper)
"""

import os
import hashlib
import json
from datetime import datetime, timezone

import praw
from supabase import create_client

# --- Config ---
SUBREDDITS = ["Peptides", "SARMs", "Biohackers", "MorePlatesMoreDates", "PEDs"]
PEPTIDE_KEYWORDS = [
    "bpc-157", "bpc157", "tb-500", "tb500", "thymosin",
    "pt-141", "bremelanotide", "semaglutide", "ozempic", "wegovy",
    "tirzepatide", "mounjaro", "cjc-1295", "cjc1295", "ipamorelin",
    "ghk-cu", "copper peptide", "thymosin alpha",
    "dsip", "selank", "semax", "epithalon", "epitalon",
    "ghrp-6", "ghrp-2", "hexarelin", "tesamorelin",
    "aod-9604", "melanotan", "kpv", "ll-37", "cathelicidin",
    "mots-c", "ss-31", "elamipretide", "nad+", "cerebrolysin",
    "dihexa", "pe-22-28", "rg3", "ginsenoside",
    "retatrutide", "survodutide",
]
MAX_POSTS_PER_SUB = 100


def get_content_hash(url: str, content: str) -> str:
    """SHA-256 hash for deduplication."""
    raw = f"{url}|{content}"
    return hashlib.sha256(raw.encode()).hexdigest()


def matches_peptide(text: str) -> bool:
    """Check if text mentions any known peptide."""
    text_lower = text.lower()
    return any(kw in text_lower for kw in PEPTIDE_KEYWORDS)


def main():
    # Init Reddit
    reddit = praw.Reddit(
        client_id=os.environ["REDDIT_CLIENT_ID"],
        client_secret=os.environ["REDDIT_CLIENT_SECRET"],
        user_agent=os.environ.get("REDDIT_USER_AGENT", "PeptideCodex/1.0"),
    )

    # Init Supabase
    supabase = create_client(
        os.environ["SUPABASE_URL"],
        os.environ["SUPABASE_KEY"],
    )

    ingested = 0
    skipped = 0

    for sub_name in SUBREDDITS:
        print(f"Scraping r/{sub_name}...")
        try:
            subreddit = reddit.subreddit(sub_name)
            posts = subreddit.new(limit=MAX_POSTS_PER_SUB)

            for post in posts:
                # Combine title + body for matching
                full_text = f"{post.title} {post.selftext}"
                if not matches_peptide(full_text):
                    continue

                # Skip very short posts
                if len(post.selftext) < 50:
                    continue

                content_hash = get_content_hash(
                    f"https://reddit.com{post.permalink}",
                    post.selftext,
                )

                raw_data = {
                    "title": post.title,
                    "content": post.selftext[:5000],  # Cap at 5K chars
                    "author": str(post.author) if post.author else "[deleted]",
                    "subreddit": sub_name,
                    "url": f"https://reddit.com{post.permalink}",
                    "score": post.score,
                    "num_comments": post.num_comments,
                    "created_utc": datetime.fromtimestamp(
                        post.created_utc, tz=timezone.utc
                    ).isoformat(),
                    "flair": post.link_flair_text,
                }

                # Insert into raw_ingestion (upsert on content_hash)
                try:
                    supabase.table("raw_ingestion").upsert(
                        {
                            "source": "reddit",
                            "raw_data": raw_data,
                            "content_hash": content_hash,
                            "processed": False,
                        },
                        on_conflict="content_hash",
                    ).execute()
                    ingested += 1
                except Exception as e:
                    if "duplicate" in str(e).lower():
                        skipped += 1
                    else:
                        print(f"  Error inserting: {e}")

        except Exception as e:
            print(f"  Error scraping r/{sub_name}: {e}")

    print(f"\nDone. Ingested: {ingested}, Skipped (duplicates): {skipped}")


if __name__ == "__main__":
    main()
