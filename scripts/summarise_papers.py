"""
Claude AI Paper Summariser for Peptide Codex
Takes raw PubMed papers and generates plain-English summaries
"""

import os
import json
from datetime import datetime

import anthropic
from supabase import create_client

SUMMARY_PROMPT = """You are a science communicator. Summarise this research paper for a general audience.

Paper title: {title}
Journal: {journal}
Abstract: {abstract}

Respond in this exact JSON format:
{{
  "plain_summary": "2-3 sentence plain English summary of what they studied and found",
  "key_findings": ["finding 1", "finding 2", "finding 3"],
  "limitations": ["limitation 1", "limitation 2"],
  "evidence_level": "one of: meta-analysis, human-trial, animal-study, in-vitro"
}}

Rules:
- Write for someone with NO science background
- Avoid jargon — if you must use a technical term, explain it in parentheses
- Be honest about limitations
- evidence_level should reflect the actual study type:
  - "meta-analysis" = reviews/combines multiple studies
  - "human-trial" = tested in humans (RCT, clinical trial, cohort)
  - "animal-study" = tested in animals (mice, rats, etc.)
  - "in-vitro" = lab/cell culture only
"""

# Peptide keyword → ID mapping
PEPTIDE_KEYWORDS = {
    "bpc-157": None, "bpc 157": None, "bpc157": None,
    "tb-500": None, "thymosin beta": None,
    "semaglutide": None, "ozempic": None,
    "tirzepatide": None, "mounjaro": None,
    "ipamorelin": None,
    "cjc-1295": None, "cjc1295": None,
    "ghk-cu": None, "copper peptide": None,
    "thymosin alpha": None,
    "dsip": None, "delta sleep": None,
    "selank": None, "semax": None,
    "epithalon": None, "epitalon": None,
    "ghrp-6": None, "ghrp-2": None,
    "hexarelin": None, "tesamorelin": None,
    "aod-9604": None,
    "melanotan": None,
    "kpv": None, "ll-37": None, "cathelicidin": None,
    "mots-c": None, "ss-31": None, "elamipretide": None,
    "nad+": None, "nicotinamide adenine": None,
    "cerebrolysin": None, "dihexa": None,
    "pe-22-28": None, "rg3": None, "ginsenoside": None,
    "retatrutide": None, "survodutide": None,
}


def match_peptide_id(text: str, peptide_map: dict) -> str | None:
    """Find which peptide a paper is about."""
    text_lower = text.lower()
    for keyword, pid in peptide_map.items():
        if keyword in text_lower:
            return pid
    return None


def main():
    client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])
    supabase = create_client(
        os.environ["SUPABASE_URL"],
        os.environ["SUPABASE_KEY"],
    )

    # Load peptide map
    peptides_result = supabase.table("peptides").select("id, name, slug").execute()
    peptide_map = {}
    for p in peptides_result.data or []:
        peptide_map[p["name"].lower()] = p["id"]
        peptide_map[p["slug"]] = p["id"]

    # Update PEPTIDE_KEYWORDS with actual IDs
    for kw in PEPTIDE_KEYWORDS:
        for name, pid in peptide_map.items():
            if kw in name or name in kw:
                PEPTIDE_KEYWORDS[kw] = pid
                break

    # Fetch unprocessed PubMed entries
    raw_result = (
        supabase.table("raw_ingestion")
        .select("*")
        .eq("source", "pubmed")
        .eq("processed", False)
        .limit(50)
        .execute()
    )

    summarised = 0
    for raw in raw_result.data or []:
        data = raw["raw_data"]
        title = data.get("title", "")
        abstract = data.get("abstract", "")
        journal = data.get("journal", "")

        if not abstract or len(abstract) < 100:
            supabase.table("raw_ingestion").update(
                {"processed": True}
            ).eq("id", raw["id"]).execute()
            continue

        # Match to a peptide
        peptide_id = match_peptide_id(
            f"{title} {abstract}", PEPTIDE_KEYWORDS
        )
        if not peptide_id:
            supabase.table("raw_ingestion").update(
                {"processed": True}
            ).eq("id", raw["id"]).execute()
            continue

        # Call Claude API
        try:
            prompt = SUMMARY_PROMPT.format(
                title=title,
                journal=journal,
                abstract=abstract[:3000],
            )

            message = client.messages.create(
                model="claude-sonnet-4-20250514",
                max_tokens=1024,
                messages=[{"role": "user", "content": prompt}],
            )

            response_text = message.content[0].text

            # Parse JSON response
            summary_data = json.loads(response_text)

            # Insert into papers table
            paper = {
                "peptide_id": peptide_id,
                "title": title,
                "authors": data.get("authors", []),
                "journal": journal,
                "published_date": data.get("published_date"),
                "doi": data.get("doi"),
                "pubmed_id": data.get("pubmed_id"),
                "evidence_level": summary_data.get("evidence_level", "animal-study"),
                "plain_summary": summary_data.get("plain_summary", ""),
                "key_findings": summary_data.get("key_findings", []),
                "limitations": summary_data.get("limitations", []),
                "source_url": data.get("source_url", ""),
            }

            supabase.table("papers").upsert(
                paper, on_conflict="doi"
            ).execute()

            # Mark as processed
            supabase.table("raw_ingestion").update(
                {"processed": True}
            ).eq("id", raw["id"]).execute()

            summarised += 1
            print(f"  Summarised: {title[:60]}...")

        except json.JSONDecodeError:
            print(f"  Failed to parse Claude response for: {title[:60]}")
        except Exception as e:
            print(f"  Error summarising: {e}")

    print(f"\nDone. Summarised {summarised} papers")


if __name__ == "__main__":
    main()
