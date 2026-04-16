-- The Peptide Codex — initial Supabase schema.
-- Mirrors BUILD-SPEC.md §4. Run in Supabase SQL editor or `supabase db push`.

-- Safety: idempotent-ish. Drop only if you want a clean slate.
-- DROP TABLE IF EXISTS peptide_analytics, raw_ingestion, papers, experiences,
--   trusted_sources, peptides CASCADE;

------------------------------------------------------------
-- Peptides — master reference table
------------------------------------------------------------
CREATE TABLE IF NOT EXISTS peptides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  also_known_as TEXT[] DEFAULT '{}',
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  mechanism TEXT,
  common_uses TEXT[] DEFAULT '{}',
  dosage_range TEXT,
  half_life TEXT,
  side_effects TEXT[] DEFAULT '{}',
  legal_status JSONB DEFAULT '{}',
  trending_score DECIMAL DEFAULT 0,
  mention_count_7d INTEGER DEFAULT 0,
  mention_count_30d INTEGER DEFAULT 0,
  experience_count INTEGER DEFAULT 0,
  paper_count INTEGER DEFAULT 0,
  evidence_levels TEXT[] DEFAULT '{}',
  sequence TEXT,
  molecular_weight DECIMAL,
  related_peptides TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

------------------------------------------------------------
-- Experiences — Reddit / X aggregated user reports
------------------------------------------------------------
CREATE TABLE IF NOT EXISTS experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  peptide_id UUID REFERENCES peptides(id) ON DELETE CASCADE,
  source TEXT NOT NULL CHECK (source IN ('reddit', 'twitter')),
  source_url TEXT,
  source_user TEXT,
  trust_tier TEXT CHECK (trust_tier IN ('expert', 'trusted', 'community')),
  content TEXT NOT NULL,
  dosage_mentioned TEXT,
  duration_mentioned TEXT,
  sentiment TEXT CHECK (sentiment IN ('positive', 'negative', 'neutral')),
  engagement_score INTEGER DEFAULT 0,
  content_hash TEXT UNIQUE,
  posted_at TIMESTAMPTZ,
  scraped_at TIMESTAMPTZ DEFAULT NOW()
);

------------------------------------------------------------
-- Research papers (PubMed + Claude-summarised)
------------------------------------------------------------
CREATE TABLE IF NOT EXISTS papers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  peptide_id UUID REFERENCES peptides(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  authors TEXT[] DEFAULT '{}',
  journal TEXT,
  published_date DATE,
  doi TEXT UNIQUE,
  pubmed_id TEXT,
  evidence_level TEXT,
  plain_summary TEXT,
  key_findings TEXT[] DEFAULT '{}',
  limitations TEXT[] DEFAULT '{}',
  source_url TEXT,
  fetched_at TIMESTAMPTZ DEFAULT NOW()
);

------------------------------------------------------------
-- Trusted sources registry (seeded from src/data/trusted-sources.json)
------------------------------------------------------------
CREATE TABLE IF NOT EXISTS trusted_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform TEXT NOT NULL CHECK (platform IN ('reddit', 'twitter')),
  username TEXT NOT NULL,
  display_name TEXT,
  tier TEXT CHECK (tier IN ('expert', 'trusted', 'community')),
  follower_count INTEGER DEFAULT 0,
  peptide_post_count INTEGER DEFAULT 0,
  verified BOOLEAN DEFAULT FALSE,
  bio TEXT,
  profile_url TEXT,
  added_at TIMESTAMPTZ DEFAULT NOW(),
  last_checked TIMESTAMPTZ,
  UNIQUE(platform, username)
);

------------------------------------------------------------
-- Per-peptide daily analytics (time series)
------------------------------------------------------------
CREATE TABLE IF NOT EXISTS peptide_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  peptide_id UUID REFERENCES peptides(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  reddit_mentions INTEGER DEFAULT 0,
  twitter_mentions INTEGER DEFAULT 0,
  pubmed_new_papers INTEGER DEFAULT 0,
  page_views INTEGER DEFAULT 0,
  UNIQUE(peptide_id, date)
);

------------------------------------------------------------
-- Raw ingestion staging (pipeline writes here first, then filter_trusted.py
-- processes rows into `experiences`)
------------------------------------------------------------
CREATE TABLE IF NOT EXISTS raw_ingestion (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source TEXT NOT NULL,
  raw_data JSONB NOT NULL,
  content_hash TEXT,
  processed BOOLEAN DEFAULT FALSE,
  ingested_at TIMESTAMPTZ DEFAULT NOW()
);

------------------------------------------------------------
-- Indexes
------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_experiences_peptide    ON experiences(peptide_id);
CREATE INDEX IF NOT EXISTS idx_experiences_source     ON experiences(source);
CREATE INDEX IF NOT EXISTS idx_experiences_sentiment  ON experiences(sentiment);
CREATE INDEX IF NOT EXISTS idx_papers_peptide         ON papers(peptide_id);
CREATE INDEX IF NOT EXISTS idx_analytics_peptide_date ON peptide_analytics(peptide_id, date);
CREATE INDEX IF NOT EXISTS idx_peptides_slug          ON peptides(slug);
CREATE INDEX IF NOT EXISTS idx_peptides_category      ON peptides(category);
CREATE INDEX IF NOT EXISTS idx_peptides_trending      ON peptides(trending_score DESC);
CREATE INDEX IF NOT EXISTS idx_raw_ingestion_unprocessed
  ON raw_ingestion(processed)
  WHERE processed = FALSE;

------------------------------------------------------------
-- Row Level Security — public read on reference data, writes only via
-- service-role key used by the pipeline.
------------------------------------------------------------
ALTER TABLE peptides           ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiences        ENABLE ROW LEVEL SECURITY;
ALTER TABLE papers             ENABLE ROW LEVEL SECURITY;
ALTER TABLE trusted_sources    ENABLE ROW LEVEL SECURITY;
ALTER TABLE peptide_analytics  ENABLE ROW LEVEL SECURITY;
ALTER TABLE raw_ingestion      ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'peptides' AND policyname = 'read_all') THEN
    CREATE POLICY read_all ON peptides          FOR SELECT USING (true);
    CREATE POLICY read_all ON experiences       FOR SELECT USING (true);
    CREATE POLICY read_all ON papers            FOR SELECT USING (true);
    CREATE POLICY read_all ON trusted_sources   FOR SELECT USING (true);
    CREATE POLICY read_all ON peptide_analytics FOR SELECT USING (true);
  END IF;
END $$;

-- raw_ingestion stays locked down — never publicly readable.

------------------------------------------------------------
-- updated_at trigger for peptides
------------------------------------------------------------
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_peptides_updated_at ON peptides;
CREATE TRIGGER trg_peptides_updated_at
  BEFORE UPDATE ON peptides
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
