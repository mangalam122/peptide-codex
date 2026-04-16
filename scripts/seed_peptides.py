"""
Database Seeder for Peptide Codex
Seeds the Supabase peptides table from the TypeScript seed data.
Run once to initialise the database.
"""

import os
import json

from supabase import create_client

# All 30 peptides — same data as src/data/peptides.ts
PEPTIDES = [
    {
        "name": "BPC-157",
        "slug": "bpc-157",
        "also_known_as": ["Body Protection Compound-157", "PL 14736", "Bepecin"],
        "category": "regenerative",
        "description": "A pentadecapeptide derived from human gastric juice. BPC-157 has shown remarkable regenerative properties in animal studies, promoting healing of tendons, ligaments, muscles, and the gastrointestinal tract.",
        "mechanism": "Upregulates growth hormone receptors, promotes angiogenesis, modulates nitric oxide synthesis, and interacts with the dopaminergic system.",
        "common_uses": ["Tendon/ligament repair", "Gut healing", "Muscle recovery", "Joint pain", "Neuroprotection"],
        "dosage_range": "250-500 mcg 1-2x daily (subcutaneous or oral)",
        "half_life": "~4 hours",
        "side_effects": ["Nausea (rare)", "Dizziness (rare)", "Headache (rare)"],
        "legal_status": {"US": "Not FDA-approved, research chemical", "UK": "Not approved for human use", "EU": "Not approved, research use only", "AU": "Schedule 4"},
        "evidence_levels": ["animal-study", "in-vitro"],
        "sequence": "Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val",
        "molecular_weight": 1419.53,
        "related_peptides": ["tb-500", "ghk-cu"],
    },
    # ... remaining 29 peptides would follow the same pattern
    # In production, load from a JSON file or the TypeScript source
]


def main():
    supabase = create_client(
        os.environ["SUPABASE_URL"],
        os.environ["SUPABASE_KEY"],
    )

    print("Seeding peptides table...")

    for peptide in PEPTIDES:
        try:
            supabase.table("peptides").upsert(
                peptide, on_conflict="slug"
            ).execute()
            print(f"  Seeded: {peptide['name']}")
        except Exception as e:
            print(f"  Error seeding {peptide['name']}: {e}")

    print(f"\nDone. Seeded {len(PEPTIDES)} peptides.")


if __name__ == "__main__":
    main()
