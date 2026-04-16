"""
X (Twitter) Scraper for Peptide Codex
Uses Twitter API v2 via Tweepy
Searches for peptide mentions from curated accounts + keyword search
"""

import os
import hashlib
import json
from datetime import datetime, timezone

import tweepy
from supabase import create_client

# --- Config ---
SEARCH_QUERIES = [
    "BPC-157 OR BPC157",
    "semaglutide OR ozempic OR wegovy",
    "tirzepatide OR mounjaro",
    "ipamorelin OR CJC-1295",
    "TB-500 OR thymosin beta",
    "peptide therapy",
    "GHK-Cu OR copper peptide",
    "retatrutide OR survodutide",
    "epithalon OR MOTS-c OR SS-31",
    "selank OR semax",
]
MAX_RESULTS_PER_QUERY = 100


def get_content_hash(url: str, content: str) -> str:
    """SHA-256 hash for deduplication."""
    raw = f"{url}|{content}"
    return hashlib.sha256(raw.encode()).hexdigest()


def main():
    bearer_token = os.environ["TWITTER_BEARER_TOKEN"]
    client = tweepy.Client(bearer_token=bearer_token, wait_on_rate_limit=True)

    supabase = create_client(
        os.environ["SUPABASE_URL"],
        os.environ["SUPABASE_KEY"],
    )

    ingested = 0
    skipped = 0

    for query in SEARCH_QUERIES:
        print(f"Searching X for: {query}")
        try:
            # Search recent tweets (last 7 days)
            response = client.search_recent_tweets(
                query=f"{query} -is:retweet lang:en",
                max_results=min(MAX_RESULTS_PER_QUERY, 100),
                tweet_fields=[
                    "author_id", "created_at", "public_metrics",
                    "text", "conversation_id",
                ],
                user_fields=["username", "name", "public_metrics", "verified"],
                expansions=["author_id"],
            )

            if not response.data:
                print(f"  No results for: {query}")
                continue

            # Build user lookup
            users = {}
            if response.includes and "users" in response.includes:
                for user in response.includes["users"]:
                    users[user.id] = user

            for tweet in response.data:
                # Skip very short tweets
                if len(tweet.text) < 30:
                    continue

                author = users.get(tweet.author_id)
                tweet_url = f"https://x.com/i/status/{tweet.id}"

                content_hash = get_content_hash(tweet_url, tweet.text)

                raw_data = {
                    "content": tweet.text,
                    "author_id": str(tweet.author_id),
                    "author_username": author.username if author else "unknown",
                    "author_name": author.name if author else "Unknown",
                    "author_followers": (
                        author.public_metrics["followers_count"] if author else 0
                    ),
                    "author_verified": author.verified if author else False,
                    "url": tweet_url,
                    "likes": tweet.public_metrics.get("like_count", 0),
                    "retweets": tweet.public_metrics.get("retweet_count", 0),
                    "replies": tweet.public_metrics.get("reply_count", 0),
                    "created_at": tweet.created_at.isoformat() if tweet.created_at else None,
                }

                try:
                    supabase.table("raw_ingestion").upsert(
                        {
                            "source": "twitter",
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

        except tweepy.errors.TooManyRequests:
            print(f"  Rate limited on query: {query}")
        except Exception as e:
            print(f"  Error searching: {e}")

    print(f"\nDone. Ingested: {ingested}, Skipped (duplicates): {skipped}")


if __name__ == "__main__":
    main()
