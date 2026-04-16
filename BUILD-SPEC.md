# THE PEPTIDE CODEX — COMPLETE BUILD SPECIFICATION

**Version:** 4.0 — FINAL BUILD DOCUMENT  
**Date:** 6 April 2026  
**Purpose:** This single document contains everything needed to build The Peptide Codex from scratch. Hand this to Claude Code and say "build this".

---

## 1. PROJECT OVERVIEW

The Peptide Codex is a peptide reference platform — a community-driven database that aggregates user experiences from Reddit and X (Twitter), simplifies research papers for non-scientific readers, and tracks trending peptide popularity. Think of it as "the punk zine of peptide science."

**Domain:** peptidecodex.com  
**Target audience:** Biohackers, health optimizers, peptide researchers, curious beginners  
**Design language:** Neobrutalist Lab Report — raw, anti-corporate, monospace type, hard borders, highlighter accents  
**Budget constraint:** Under £10/month total (use free tiers everywhere)

---

## 2. TECH STACK

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | Next.js 14 (App Router, Static Export) | SSG for perfect SEO + free Vercel hosting |
| Language | TypeScript (strict mode) | Type safety across the entire codebase |
| Styling | Tailwind CSS v3 + custom neobrutalist theme | Fast development, consistent design tokens |
| Database | Supabase (PostgreSQL) | Free tier: 500MB DB, 50K MAU, REST API |
| Search | Fuse.js (client-side fuzzy search) | Zero-cost, runs in browser, no backend needed |
| Charts | Recharts | React-native charting, works with SSG |
| Hosting | Vercel (free tier) | Auto-deploy from GitHub, global CDN, free SSL |
| Domain | Cloudflare DNS (~£10/year) | Free DNS + CDN layer |
| Analytics | Umami (self-hosted on Vercel) | Privacy-friendly, no cookie banner needed |
| Pipeline | GitHub Actions (cron jobs) | Free 2,000 min/month for scrapers |
| AI Summaries | Claude API (batch) | Summarise research papers in plain English |

**Key architectural decision: Static Site Generation (SSG)**  
The site pre-renders all HTML at build time. Users get static files from a CDN — no server, no database queries at runtime. Data freshness comes from daily rebuilds triggered by the pipeline. This gives us: perfect SEO (Google sees full HTML), fastest possible page loads, and zero hosting cost.

---

## 3. DESIGN SYSTEM — NEOBRUTALIST LAB

### 3.1 Philosophy
Raw. Loud. Anti-corporate. Like a scientist's punk zine — lab data presented with zero polish. Hard borders, tilted elements, monospace type, highlighter accents. Every other peptide site looks like a generic health blog. We look like a lab notebook that escaped containment.

### 3.2 Color Palette

```
--bg-paper:      #f0ede4   // Main background — aged lab paper
--bg-white:      #faf8f2   // Card backgrounds — cleaner paper
--ink:           #1a1a1a   // Primary text, borders, outlines
--ink-soft:      #4a4a4a   // Secondary text
--ink-faint:     #8a8a7a   // Tertiary text, metadata
--accent-red:    #ff3c00   // Primary accent — warnings, hot badges, logo
--accent-lime:   #ceff00   // Highlighter — active states, tags, CTAs
--accent-blue:   #2563eb   // Links, research, evidence
--accent-purple: #7c3aed   // Categories, secondary actions
--positive:      #16a34a   // Positive sentiment, uptrends
--negative:      #dc2626   // Negative sentiment, downtrends
--reddit:        #ff4500   // Reddit source badge
--twitter:       #1a1a1a   // X/Twitter source badge
```

### 3.3 Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| Logo / brand | Courier New | 24px | 900 (inside tilted colored box) |
| Section headings | Courier New | 16-18px | 700, UPPERCASE |
| Card titles | Arial Black / system-ui | 15-16px | 800, letter-spacing -0.5px |
| Body text | Courier New | 13-14px | 400 |
| Badges/labels | Courier New | 10-11px | 700, inside hard-border boxes |
| Data/numbers | Courier New | 14px | 700 |

### 3.4 Visual Rules

1. **Hard borders only** — 2px solid #1a1a1a on cards, sections, badges. No soft shadows, no rounded corners (except occasional 4px on badges).
2. **Tilted elements** — Logo, category badges, and feature tags use `rotate(-2deg)` or `rotate(1.5deg)` for a hand-placed feel.
3. **Highlighter accents** — `#ceff00` background on key labels, like a highlighter over important text.
4. **Stamp/sticker aesthetic** — Trust tier badges look like rubber stamps. Evidence levels look like lab stickers.
5. **Window chrome** — Major sections have a top bar with red/yellow/green dots (like macOS window controls).
6. **No gradients** — Flat colors only. Brutalist means brutal.
7. **Generous whitespace** — Content breathes despite raw aesthetic.
8. **Redaction aesthetic** — Disclaimers styled like classified/redacted documents with dashed borders.
9. **Shadow on hover** — Cards get `box-shadow: 4px 4px 0px 0px #1a1a1a` and `-translate-y-0.5` on hover.
10. **Selection color** — Text selection uses `#ceff00` background.

### 3.5 Component Anatomy

**Peptide Card:**
```
┌─────────────────────────────────┐  ← 2px solid #1a1a1a
│ ┌──────────┐                    │
│ │REGENERATIVE│ ← tilted badge    │
│ └──────────┘                    │
│                                 │
│ BPC-157_                        │  ← Arial Black, underscore suffix
│                                 │
│ Body protection compound.       │  ← Courier New, 13px
│ Gut healing, tendon repair.     │
│                                 │
│ [ANIMAL] [IN VITRO]            │  ← hard-border mini badges
│                                 │
│ ─────────────────────────────   │  ← 2px divider line
│ 47 exp  ·  12 papers  ·  +23%  │  ← monospace data row
└─────────────────────────────────┘
```

**Badge System:**

| Badge Type | Style |
|------------|-------|
| Category | Tilted (-2deg), colored bg, 2px black border |
| Evidence: FDA Approved | Green bg (#16a34a), white text, stamp-style |
| Evidence: Human Trial | Blue bg (#2563eb), white text |
| Evidence: Animal Study | Purple bg (#7c3aed), white text |
| Evidence: In Vitro | Black bg (#1a1a1a), white text |
| Evidence: Meta-Analysis | Red bg (#ff3c00), white text |
| Trust: Expert | Red (#ff3c00) border, stamp-style, rotate(1.5deg) |
| Trust: Trusted | Lime (#ceff00) bg, black text |
| Trust: Community | Black outline only, no fill |
| Source: Reddit | Red (#ff4500) bg, white text |
| Source: X | Black bg, white text |
| Trending Up | Green text (#16a34a), ↑ prefix |
| Trending Down | Red text (#dc2626), ↓ prefix |

---

## 4. DATABASE SCHEMA

Use Supabase (PostgreSQL). Create these tables:

```sql
-- Peptide master table
CREATE TABLE peptides (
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

-- User experiences from Reddit & X
CREATE TABLE experiences (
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

-- Research papers
CREATE TABLE papers (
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

-- Trusted sources registry
CREATE TABLE trusted_sources (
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

-- Daily analytics per peptide
CREATE TABLE peptide_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  peptide_id UUID REFERENCES peptides(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  reddit_mentions INTEGER DEFAULT 0,
  twitter_mentions INTEGER DEFAULT 0,
  pubmed_new_papers INTEGER DEFAULT 0,
  page_views INTEGER DEFAULT 0,
  UNIQUE(peptide_id, date)
);

-- Raw ingestion staging (pipeline writes here first)
CREATE TABLE raw_ingestion (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source TEXT NOT NULL,
  raw_data JSONB NOT NULL,
  content_hash TEXT,
  processed BOOLEAN DEFAULT FALSE,
  ingested_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_experiences_peptide ON experiences(peptide_id);
CREATE INDEX idx_experiences_source ON experiences(source);
CREATE INDEX idx_experiences_sentiment ON experiences(sentiment);
CREATE INDEX idx_papers_peptide ON papers(peptide_id);
CREATE INDEX idx_analytics_peptide_date ON peptide_analytics(peptide_id, date);
CREATE INDEX idx_peptides_slug ON peptides(slug);
CREATE INDEX idx_peptides_category ON peptides(category);
CREATE INDEX idx_peptides_trending ON peptides(trending_score DESC);
```

---

## 5. PROJECT FILE STRUCTURE

```
peptide-codex/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── layout.tsx                # Root layout — NavBar, fonts, global CSS
│   │   ├── page.tsx                  # Homepage — trending, featured cards, search
│   │   ├── globals.css               # Tailwind + neobrutalist component styles
│   │   ├── peptides/
│   │   │   └── page.tsx              # Full catalogue — card grid + category filters
│   │   ├── peptide/
│   │   │   └── [slug]/
│   │   │       └── page.tsx          # Individual peptide detail page (tabbed)
│   │   ├── learn/
│   │   │   └── page.tsx              # "What are peptides?" beginner guide
│   │   ├── trending/
│   │   │   └── page.tsx              # Analytics dashboard with charts
│   │   ├── about/
│   │   │   └── page.tsx              # About + methodology + disclaimers
│   │   ├── sitemap.ts                # Auto-generated sitemap from peptide slugs
│   │   └── robots.ts                 # robots.txt config
│   │
│   ├── components/
│   │   ├── ui/                       # Atomic UI components
│   │   │   ├── Badge.tsx             # Category badge (tilted, colored)
│   │   │   ├── EvidenceTag.tsx       # Evidence level mini-badge
│   │   │   ├── TrustBadge.tsx        # Trust tier stamp badge
│   │   │   ├── SourceBadge.tsx       # Reddit/X source indicator
│   │   │   ├── SentimentTag.tsx      # Positive/negative/neutral indicator
│   │   │   ├── TrendIndicator.tsx    # ↑/↓ percentage with color
│   │   │   └── SearchBar.tsx         # Global search input ('use client')
│   │   │
│   │   ├── cards/                    # Card components
│   │   │   ├── PeptideCard.tsx       # Peptide summary card for grids
│   │   │   ├── ExperienceCard.tsx    # User experience card (Reddit/X)
│   │   │   └── PaperCard.tsx         # Research paper summary card
│   │   │
│   │   ├── layout/                   # Layout components
│   │   │   ├── NavBar.tsx            # Header with window chrome + nav tags
│   │   │   └── Footer.tsx            # Disclaimer + credits
│   │   │
│   │   ├── charts/                   # Data visualization ('use client')
│   │   │   ├── TrendLine.tsx         # Mentions over time line chart
│   │   │   ├── SentimentPie.tsx      # Sentiment breakdown pie chart
│   │   │   └── MentionBar.tsx        # Source breakdown bar chart
│   │   │
│   │   └── illustrations/           # SVG illustrations for /learn page
│   │       ├── AminoChainDiagram.tsx # Amino acids forming a peptide chain
│   │       ├── ReceptorBinding.tsx   # Lock-and-key cell receptor diagram
│   │       └── EvidencePyramid.tsx   # Evidence level hierarchy
│   │
│   ├── lib/                          # Shared utilities
│   │   ├── types.ts                  # TypeScript interfaces (mirrors DB schema)
│   │   ├── supabase.ts               # Supabase client initialization
│   │   ├── seo.ts                    # Meta tag + Schema.org JSON-LD generators
│   │   ├── trending.ts               # Trending score calculation utilities
│   │   └── search.ts                 # Fuse.js configuration + index builder
│   │
│   └── data/                         # Static seed data (used before Supabase)
│       ├── peptides.ts               # All 30 seed peptides with full details
│       └── trusted-sources.json      # Curated trusted accounts list
│
├── scripts/                          # Pipeline scripts (Python)
│   ├── scrape_reddit.py              # Reddit API scraper (PRAW + Pullpush)
│   ├── scrape_twitter.py             # X API v2 scraper
│   ├── fetch_pubmed.py               # PubMed Entrez API fetcher
│   ├── filter_trusted.py             # Trust filter engine
│   ├── summarise_papers.py           # Claude API paper summariser
│   ├── calculate_trends.py           # Trending score calculator
│   └── seed_peptides.py              # Initial database seeder
│
├── .github/
│   └── workflows/
│       └── daily-update.yml          # Cron: scrape → filter → enrich → rebuild
│
├── public/                           # Static assets
│   ├── favicon.ico
│   └── og-image.png                  # Open Graph preview image
│
├── tailwind.config.ts                # Neobrutalist theme tokens
├── postcss.config.js
├── next.config.js                    # Static export config
├── tsconfig.json
├── package.json
└── README.md
```

---

## 6. MVP FEATURES — DETAILED SPECIFICATIONS

### Feature 1: Peptide Cards + Detail Pages

**Catalogue page (/peptides):**
- Responsive card grid (1 col mobile, 2 col tablet, 3 col desktop)
- Category filter bar at top (clickable tags that filter the grid)
- Sort options: trending, alphabetical, most experiences, most research
- Each card is a `<Link>` to `/peptide/[slug]`
- Card shows: name, category badge (tilted), description (truncated), evidence badges, stats row (experiences · papers · trend%)

**Detail page (/peptide/[slug]):**
- Uses `generateStaticParams()` to pre-render all 30 pages at build time
- Tabbed interface: Overview | Research | Experiences | Trends
- **Overview tab:** Full description, mechanism of action, common uses, dosage range (with disclaimer), half-life, side effects, legal status by country, amino acid sequence (if available), related peptides (linked cards)
- **Research tab:** List of PaperCard components, filterable by evidence level
- **Experiences tab:** List of ExperienceCard components, filterable by source (Reddit/X), trust tier, sentiment
- **Trends tab:** TrendLine chart (mentions over 30 days), SentimentPie chart, MentionBar chart (Reddit vs X breakdown)

### Feature 2: "What Are Peptides?" Beginner's Guide (/learn)

A single long-form educational page with 5 sections:

1. **What is a peptide?** — Plain English explanation with an SVG illustration of amino acids linking together into a chain. "If proteins are sentences, peptides are words."
2. **How do peptides work?** — Lock-and-key receptor binding illustration. Explains that peptides are chemical messengers that bind to specific cell receptors.
3. **Why are people interested?** — Overview of research areas: healing, longevity, cognition, body composition. Difference between FDA-approved and research compounds.
4. **How to read peptide research** — Evidence pyramid illustration (in vitro at bottom → meta-analysis at top). Explains what each level means in practice.
5. **Glossary** — Key terms defined: amino acid, receptor, half-life, subcutaneous, bioavailability, angiogenesis, etc. Each term linkable from other pages.

All illustrations should use the neobrutalist style: hard black borders, monospace labels, flat colors, no gradients.

### Feature 3: Community Experiences (Reddit & X)

**On each peptide detail page (Experiences tab):**
- ExperienceCard components showing:
  - Source badge (Reddit red or X black)
  - Username
  - Trust tier badge (Expert stamp / Trusted highlighter / Community outline)
  - Experience text (expandable if long)
  - Dosage mentioned (highlighted if present)
  - Duration mentioned (highlighted if present)
  - Sentiment indicator (green +POSITIVE / red -NEGATIVE / gray ~NEUTRAL)
  - Engagement metrics (↑125 for Reddit upvotes, 2.4K❤️ for X likes)
  - Relative timestamp ("3h ago", "2 weeks ago")
  - Link to original post
- Filters: source (All / Reddit / X), trust tier, sentiment
- Sort: most recent, most engaged, most relevant

**Trust tier criteria (for pipeline, documented here for context):**
- Expert: verified account, 50K+ followers, 100+ peptide posts, known researcher/practitioner
- Trusted: 10K+ followers, 50+ peptide posts, consistent quality
- Community: 1K+ followers, 20+ peptide posts, community recognized

### Feature 4: Research Paper Summaries

**On each peptide detail page (Research tab):**
- PaperCard components showing:
  - Paper title
  - Evidence level badge (stamp-style)
  - Journal name + publication date
  - "IN PLAIN ENGLISH" summary box (visually distinct, like a highlighted note):
    - What they studied (1 sentence)
    - What they found (2-3 key findings)
    - How strong the evidence is (badge + 1-line explanation)
    - Limitations (honest caveats)
  - DOI link to original paper
  - Authors (collapsible/truncated)

### Feature 5: Trending Analytics + Charts

**Homepage trending section:**
- Top 4-6 trending peptides displayed as chunky tag-style buttons with name + percentage change
- Color-coded: green for up, red for down

**Trending page (/trending):**
- Overview dashboard with:
  - "This week in peptides" auto-generated text summary
  - Top movers (biggest % change up and down)
  - Total mentions across all sources
- Per-peptide mini-cards with sparkline trends

**Per-peptide trends tab:**
- TrendLine: Recharts `<LineChart>` showing mentions over 30/90 days
- SentimentPie: Recharts `<PieChart>` showing positive/negative/neutral ratio
- MentionBar: Recharts `<BarChart>` showing Reddit vs X vs PubMed breakdown

**Trending score algorithm:**
```
trending_score = (mentions_7d / avg_mentions_30d) × sentiment_weight × recency_boost
```
- `recency_boost`: posts from last 48h count 2×
- `sentiment_weight`: positive=1.2, neutral=1.0, negative=0.8
- Normalised to percentage change vs previous 7-day period

---

## 7. SEO REQUIREMENTS

### Technical SEO (implement in code):
- `output: 'export'` in next.config.js for full static HTML
- Auto-generated `sitemap.xml` from all peptide slugs
- `robots.txt` allowing all crawlers
- Canonical URLs on every page: `<link rel="canonical" href="https://peptidecodex.com/peptide/bpc-157/">`
- Trailing slashes enabled for consistent URLs

### Per-page meta tags:
- Unique `<title>` and `<meta name="description">` for every page
- Open Graph tags (og:title, og:description, og:image, og:url)
- Twitter Card tags (twitter:card, twitter:title, twitter:description)
- Example title format: "BPC-157 — Research, Experiences & Trends | Peptide Codex"
- Example description: "Everything about BPC-157: simplified research summaries, real community experiences from Reddit & X, trending data, and evidence levels. The raw science database."

### Structured data (JSON-LD per page):
- Homepage: `WebSite` schema with `SearchAction`
- Peptide pages: `MedicalEntity` + `FAQPage` + `BreadcrumbList`
- Learn page: `Article` + `FAQPage`
- All pages: `Organization` schema for Peptide Codex

### Content SEO:
- Every peptide page has 500+ words of unique content
- Internal linking: each peptide links to related peptides
- Glossary terms link back to /learn page
- Fresh content signal: daily rebuilds change timestamps

---

## 8. DATA PIPELINE (Post-MVP Automation)

### GitHub Actions workflow (.github/workflows/daily-update.yml):
```yaml
name: Daily Content Update
on:
  schedule:
    - cron: '0 6 * * *'  # 6 AM UTC daily
  workflow_dispatch:       # Manual trigger
jobs:
  update:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: '3.11'
      - name: Install dependencies
        run: pip install praw tweepy biopython supabase-py
      - name: Scrape Reddit
        run: python scripts/scrape_reddit.py
        env:
          REDDIT_CLIENT_ID: ${{ secrets.REDDIT_CLIENT_ID }}
          REDDIT_CLIENT_SECRET: ${{ secrets.REDDIT_CLIENT_SECRET }}
          SUPABASE_URL: ${{ secrets.SUPABASE_URL }}
          SUPABASE_KEY: ${{ secrets.SUPABASE_KEY }}
      - name: Scrape X
        run: python scripts/scrape_twitter.py
        env:
          TWITTER_BEARER_TOKEN: ${{ secrets.TWITTER_BEARER_TOKEN }}
          SUPABASE_URL: ${{ secrets.SUPABASE_URL }}
          SUPABASE_KEY: ${{ secrets.SUPABASE_KEY }}
      - name: Fetch PubMed
        run: python scripts/fetch_pubmed.py
        env:
          SUPABASE_URL: ${{ secrets.SUPABASE_URL }}
          SUPABASE_KEY: ${{ secrets.SUPABASE_KEY }}
      - name: Filter & Enrich
        run: |
          python scripts/filter_trusted.py
          python scripts/calculate_trends.py
      - name: Trigger Vercel Rebuild
        run: curl -X POST "${{ secrets.VERCEL_DEPLOY_HOOK }}"
```

### Reddit scraper targets:
- r/Peptides, r/SARMs, r/Biohackers, r/MorePlatesMoreDates, r/PEDs

### Trust filter rules:
- Reddit: account age > 6 months, karma > 500, 3+ peptide posts, upvotes > 5
- X: verified/checkmarked, on curated trusted_sources.json list
- Content is hash-deduped (SHA-256 of source_url + content)

---

## 9. INITIAL SEED DATA

Start with these 30 peptides (full data for each including description, mechanism, uses, dosage range, half-life, side effects, legal status, evidence levels, related peptides):

1. BPC-157 (regenerative)
2. TB-500 (regenerative)
3. PT-141 / Bremelanotide (melanocortin)
4. Semaglutide / Ozempic (GLP-1)
5. Tirzepatide / Mounjaro (GLP-1)
6. CJC-1295 (growth-hormone)
7. Ipamorelin (growth-hormone)
8. GHK-Cu / Copper Peptide (regenerative)
9. Thymosin Alpha-1 (immune)
10. DSIP / Delta Sleep-Inducing Peptide (nootropic)
11. Selank (nootropic)
12. Semax (nootropic)
13. Epithalon (longevity)
14. GHRP-6 (growth-hormone)
15. GHRP-2 (growth-hormone)
16. Hexarelin (growth-hormone)
17. Tesamorelin / Egrifta (growth-hormone)
18. AOD-9604 (metabolic)
19. Melanotan II (melanocortin)
20. KPV (antimicrobial)
21. LL-37 / Cathelicidin (antimicrobial)
22. Mots-C (longevity)
23. SS-31 / Elamipretide (longevity)
24. NAD+ (longevity)
25. Cerebrolysin (nootropic)
26. Dihexa (nootropic)
27. PE-22-28 (nootropic)
28. RG3 (metabolic)
29. Retatrutide (GLP-1)
30. Survodutide (GLP-1)

For MVP, seed data lives in `src/data/peptides.ts` as TypeScript arrays. Post-MVP, migrate to Supabase and fetch at build time via `getStaticProps`.

---

## 10. DEPLOYMENT CHECKLIST

1. Push to GitHub repository
2. Connect repo to Vercel (auto-detects Next.js)
3. Set environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL=https://peptidecodex.com`
4. Buy domain (peptidecodex.com) on Namecheap/Cloudflare
5. Point DNS to Vercel (CNAME record)
6. Submit sitemap to Google Search Console
7. Set up Vercel deploy hook for GitHub Actions
8. Enable GitHub Actions secrets for API keys

---

## 11. LEGAL DISCLAIMERS (Required on every page)

Display as a neobrutalist "classified/redacted" notice with dashed border:

> ⚠️ CLASSIFIED — FOR INFORMATIONAL PURPOSES ONLY
> This is not medical advice. User experiences are anecdotal and unverified.
> Research summaries are simplified — read original papers for full context.
> Consult a healthcare professional before making any health decisions.

---

## 12. BUILD ORDER (Priority)

| # | Task | Priority |
|---|------|----------|
| 1 | Project setup: Next.js + Tailwind + neobrutalist theme tokens | 🔴 CORE |
| 2 | Component library: Badge, EvidenceTag, TrustBadge, SourceBadge, SentimentTag, TrendIndicator, SearchBar, PeptideCard, ExperienceCard, PaperCard, NavBar, Footer | 🔴 CORE |
| 3 | Homepage: trending bar + featured cards + global search + hero section | 🔴 CORE |
| 4 | Peptide catalogue page: card grid + category filters + sort | 🔴 CORE |
| 5 | Individual peptide page: tabbed layout (Overview, Research, Experiences, Trends) | 🔴 CORE |
| 6 | /learn page: "What are peptides?" with neobrutalist SVG illustrations | 🔴 CORE |
| 7 | Seed all 30 peptides with full data in src/data/peptides.ts | 🔴 CORE |
| 8 | Sample experiences + papers data for top 5 peptides | 🔴 CORE |
| 9 | Global search with Fuse.js | 🟡 LAUNCH |
| 10 | SEO: meta tags, Schema.org JSON-LD, sitemap, robots.txt | 🟡 LAUNCH |
| 11 | Deploy to Vercel + domain setup guide | 🟡 LAUNCH |
| 12 | Reddit scraper (Python) + GitHub Actions cron | 🟢 POST-LAUNCH |
| 13 | X scraper + trust filter engine | 🟢 POST-LAUNCH |
| 14 | PubMed fetcher + AI paper summariser | 🟢 POST-LAUNCH |
| 15 | Trending charts with Recharts | 🟢 POST-LAUNCH |
| 16 | /trending analytics dashboard | 🟢 POST-LAUNCH |
| 17 | /about page | 🟢 POST-LAUNCH |
| 18 | Supabase migration (move from static data to DB) | 🟢 POST-LAUNCH |

🔴 = Build first (MVP core)  
🟡 = Build for launch  
🟢 = Build after initial deploy

---

## END OF SPECIFICATION

This document is self-contained. Everything needed to build The Peptide Codex is here. Start with step 1 and work sequentially. Deploy early (after step 7-8) and iterate from there.
