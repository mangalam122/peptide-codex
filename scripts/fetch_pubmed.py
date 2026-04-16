"""
PubMed Fetcher for Peptide Codex
Uses Biopython's Entrez API to fetch recent peptide research papers
"""

import os
import json
from datetime import datetime, timedelta

from Bio import Entrez
from supabase import create_client

# --- Config ---
Entrez.email = "peptidecodex@proton.me"
Entrez.api_key = os.environ.get("NCBI_API_KEY", "")

PEPTIDE_SEARCH_TERMS = [
    "BPC-157 peptide",
    "Thymosin beta-4 healing",
    "semaglutide obesity",
    "tirzepatide weight",
    "ipamorelin growth hormone",
    "GHK-Cu copper peptide",
    "Thymosin alpha-1 immune",
    "DSIP sleep peptide",
    "Selank anxiolytic",
    "Semax nootropic",
    "Epithalon telomerase",
    "GHRP-6 growth hormone",
    "AOD-9604 fat",
    "Melanotan melanocortin",
    "KPV anti-inflammatory peptide",
    "LL-37 cathelicidin antimicrobial",
    "MOTS-c mitochondrial peptide",
    "SS-31 elamipretide",
    "retatrutide triple agonist",
    "survodutide GLP-1 glucagon",
]

MAX_RESULTS = 10  # Per search term


def fetch_papers_for_term(term: str, days_back: int = 30) -> list:
    """Fetch recent PubMed papers for a search term."""
    date_from = (datetime.now() - timedelta(days=days_back)).strftime("%Y/%m/%d")
    date_to = datetime.now().strftime("%Y/%m/%d")

    try:
        handle = Entrez.esearch(
            db="pubmed",
            term=term,
            retmax=MAX_RESULTS,
            sort="date",
            mindate=date_from,
            maxdate=date_to,
            datetype="pdat",
        )
        results = Entrez.read(handle)
        handle.close()

        id_list = results.get("IdList", [])
        if not id_list:
            return []

        # Fetch full details
        handle = Entrez.efetch(
            db="pubmed",
            id=",".join(id_list),
            rettype="xml",
            retmode="xml",
        )
        records = Entrez.read(handle)
        handle.close()

        papers = []
        for article in records.get("PubmedArticle", []):
            medline = article.get("MedlineCitation", {})
            article_data = medline.get("Article", {})
            journal = article_data.get("Journal", {})

            # Extract authors
            author_list = article_data.get("AuthorList", [])
            authors = []
            for author in author_list[:5]:  # Cap at 5 authors
                last = author.get("LastName", "")
                fore = author.get("ForeName", "")
                if last:
                    authors.append(f"{last} {fore}".strip())

            # Extract DOI
            doi = ""
            for eid in article_data.get("ELocationID", []):
                if str(eid.attributes.get("EIdType", "")) == "doi":
                    doi = str(eid)

            pmid = str(medline.get("PMID", ""))

            # Get publication date
            pub_date = journal.get("JournalIssue", {}).get("PubDate", {})
            year = pub_date.get("Year", "")
            month = pub_date.get("Month", "01")
            day = pub_date.get("Day", "01")

            # Extract abstract
            abstract_parts = article_data.get("Abstract", {}).get(
                "AbstractText", []
            )
            abstract = " ".join(str(part) for part in abstract_parts)

            papers.append({
                "title": str(article_data.get("ArticleTitle", "")),
                "authors": authors,
                "journal": str(journal.get("Title", "")),
                "published_date": f"{year}-{month}-{day}" if year else None,
                "doi": doi or None,
                "pubmed_id": pmid,
                "abstract": abstract[:3000],
                "source_url": f"https://pubmed.ncbi.nlm.nih.gov/{pmid}/",
                "search_term": term,
            })

        return papers

    except Exception as e:
        print(f"  Error fetching for '{term}': {e}")
        return []


def main():
    supabase = create_client(
        os.environ["SUPABASE_URL"],
        os.environ["SUPABASE_KEY"],
    )

    total_fetched = 0

    for term in PEPTIDE_SEARCH_TERMS:
        print(f"Fetching PubMed: {term}")
        papers = fetch_papers_for_term(term, days_back=30)

        for paper in papers:
            try:
                # Use DOI or PubMed ID as unique key
                content_hash = paper.get("doi") or f"pmid:{paper['pubmed_id']}"

                supabase.table("raw_ingestion").upsert(
                    {
                        "source": "pubmed",
                        "raw_data": paper,
                        "content_hash": content_hash,
                        "processed": False,
                    },
                    on_conflict="content_hash",
                ).execute()
                total_fetched += 1
            except Exception as e:
                if "duplicate" not in str(e).lower():
                    print(f"  Error inserting: {e}")

    print(f"\nDone. Total papers fetched: {total_fetched}")


if __name__ == "__main__":
    main()
