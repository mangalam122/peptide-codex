# The Peptide Codex

**The raw science database for peptides.** A community-driven reference platform
that aggregates real user experiences from Reddit and X, simplifies research
papers into plain English, and tracks which peptides the community is actually
talking about — all in one place, free to use, no ads, no tracking beyond
anonymous visit counts.

Think of it as the punk zine of peptide science: lab-report aesthetic, zero
corporate gloss, and brutally honest about what we know and what we don't.

---

## What it does

### Browse 30 peptides, fully referenced
From household names (Semaglutide, Ozempic, Tirzepatide) to niche research
compounds (Epithalon, SS-31, PE-22-28). Every entry covers:

- **Plain-English description** — what it is and what it does, without the jargon
- **Mechanism of action** — how it actually works in the body
- **Common uses** — healing, longevity, cognition, body composition, metabolic
- **Typical dosage range** — with clear "not medical advice" disclaimers
- **Half-life & side effects** — practical info for informed reading
- **Legal status by country** — FDA-approved? Research-only? Grey area?
- **Amino acid sequence & molecular weight** — where available
- **Related peptides** — linked so you can follow the rabbit hole

### Real community experiences
User reports pulled from curated Reddit subs (r/Peptides, r/Biohackers,
r/SARMs, r/MorePlatesMoreDates) and trusted X accounts. Each experience is
tagged with:

- **Trust tier** — Expert (verified researchers/clinicians), Trusted (long-time
  contributors with consistent quality), or Community (regular users)
- **Sentiment** — positive, neutral, or negative
- **Dosage and duration** — extracted from the post when mentioned
- **Engagement** — upvotes or likes, so you can see what resonated

### Research, translated
Every paper gets an **"In Plain English"** summary:

- What they studied (one sentence)
- What they found (2-3 key findings)
- How strong the evidence is (in-vitro, animal, human trial, meta-analysis, FDA-approved)
- **Limitations** — the caveats the abstract glosses over

Links to the original DOI are always provided. We simplify — we don't replace
the source.

### Trending data
See which peptides are spiking in conversation this week. Per-peptide charts
show mentions over 30 days, sentiment breakdown (positive/negative/neutral),
and source split (Reddit vs X vs new PubMed papers).

Trending score weights mentions by sentiment and recency, so a sudden burst of
positive recent chatter moves the needle more than old neutral background noise.

### Beginner's guide
A dedicated `/learn` page covers the fundamentals for anyone new:

- What is a peptide? (if proteins are sentences, peptides are words)
- How do peptides work? (lock-and-key receptor binding, illustrated)
- Why are people interested? (healing, longevity, cognition, body comp)
- How to read peptide research (evidence pyramid, in-vitro → meta-analysis)
- Glossary of key terms

### Fast, private search
Client-side fuzzy search over the full catalogue. Hit **⌘K / Ctrl+K** from any
page, type a few letters, use arrow keys + Enter to jump. No search queries
ever leave your browser.

---

## Design philosophy

**Neobrutalist Lab Report.** Raw, anti-corporate, monospace type, hard 2px
borders, highlighter-yellow accents, tilted category badges, stamp-style trust
tier marks. Classified-document disclaimers. Window-chrome headers.

Every other peptide site looks like a generic health blog. We look like a lab
notebook that escaped containment — because the content is closer to that than
it is to a wellness brand.

**Dark mode** is a first-class citizen (toggle in the nav, remembers your
choice, respects system preference).

---

## Why this exists

Peptide information online is fragmented, hype-driven, and often behind
paywalls. Reddit threads have genuine insight but get buried. Research papers
have real evidence but are locked behind jargon. X has trusted voices mixed
with grifters selling courses.

The Peptide Codex aggregates the good signal from all three sources, filters
for credibility, simplifies the science, and presents it in one honest place —
for free, forever.

**Important:** this is informational only. Nothing here is medical advice.
Peptide use carries real risks. Consult a qualified healthcare professional
before making any health decisions.

---

## How fresh is the data?

The site rebuilds daily. A scheduled pipeline at 06:00 UTC scrapes new Reddit
and X posts, fetches new PubMed papers, re-calculates trending scores, and
summarises any new research with AI — then triggers a fresh deploy. So every
morning the site reflects the last 24 hours of peptide conversation.

---

## Tech, briefly

Next.js 14 static export (every page is pre-rendered HTML), Tailwind CSS for
the neobrutalist design system, Fuse.js for search, Recharts for
visualisations, Supabase for the database, Claude for paper summarisation,
GitHub Actions for the daily pipeline, Vercel for hosting.

Site is 100% static — no server, no runtime queries, no user tracking beyond
anonymous page-view counts. Loads instantly.

---

## Disclaimer

⚠️ **CLASSIFIED — FOR INFORMATIONAL PURPOSES ONLY**

This is not medical advice. User experiences are anecdotal and unverified.
Research summaries are simplified — read the original papers for full context.
Many peptides are not approved for human use in many jurisdictions. Consult a
qualified healthcare professional before making any health decisions.

---

## Contributing & feedback

Found a bad trust-tier call? A research paper summary that butchered the
nuance? A peptide we should add? Open an issue on this repo — we take
correction seriously because the value of the site depends on it.
