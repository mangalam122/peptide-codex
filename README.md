# The Peptide Codex

> Neobrutalist peptide reference platform — community experiences from Reddit
> and X, plain-English research summaries, and trending data. The punk zine of
> peptide science.

**Status:** MVP complete. All 41 static pages build cleanly. Post-MVP data
pipeline and Supabase migration scaffolding are in place and ready to wire up.

See [`BUILD-SPEC.md`](./BUILD-SPEC.md) for the full specification.

---

## Stack

- **Framework:** Next.js 14 (App Router, static export via `output: "export"`)
- **Language:** TypeScript strict, ES2017 target
- **Styling:** Tailwind v3 with CSS-variable theming (light + dark mode)
- **Search:** Fuse.js (client-side, weighted keys, keyboard nav, ⌘/Ctrl-K)
- **Charts:** Recharts
- **Database (post-MVP):** Supabase (PostgreSQL)
- **Pipeline:** Python 3.11 scripts orchestrated by GitHub Actions
- **AI:** Anthropic Claude API for paper summarisation
- **Hosting:** Vercel (free tier) + Cloudflare DNS

---

## Quick start

```bash
npm install
npm run dev           # http://localhost:3000
npm run build         # static export → ./out
```

Dev uses the Node.js at `/opt/homebrew/bin` on this machine; the
`.claude/start-dev.sh` wrapper ensures PATH is set correctly for the preview
server.

---

## Project layout

```
src/
├── app/                 # Next.js App Router routes
├── components/          # ui/, cards/, layout/, charts/, illustrations/
├── data/                # Static seed data (peptides, experiences, papers, trusted-sources)
└── lib/                 # types, seo (JSON-LD), search (Fuse), trending, supabase client

scripts/                 # Python pipeline (see requirements.txt)
supabase/migrations/     # SQL schema
.github/workflows/       # daily-update.yml cron
```

---

## Data pipeline

Daily cron (`0 6 * * *` UTC) runs in GitHub Actions:

1. `scrape_reddit.py` — r/Peptides, r/SARMs, r/Biohackers, r/MorePlatesMoreDates, r/PEDs
2. `scrape_twitter.py` — X API v2, 10 curated search queries
3. `fetch_pubmed.py` — Biopython Entrez, 20 search terms
4. `filter_trusted.py` — promotes `raw_ingestion` → `experiences` with trust tiers
5. `calculate_trends.py` — `(mentions_7d / avg_mentions_30d) × sentiment × recency`
6. `summarise_papers.py` — Claude API, structured JSON (plain summary, key findings, limitations, evidence level)
7. Triggers Vercel deploy hook

Required GitHub Actions secrets:

| Secret | Used by |
|---|---|
| `REDDIT_CLIENT_ID`, `REDDIT_CLIENT_SECRET`, `REDDIT_USER_AGENT` | scrape_reddit.py |
| `TWITTER_BEARER_TOKEN` | scrape_twitter.py |
| `SUPABASE_URL`, `SUPABASE_KEY` | all scripts |
| `ANTHROPIC_API_KEY` | summarise_papers.py |
| `VERCEL_DEPLOY_HOOK` | final step |

---

## Supabase setup

1. Create a new project on supabase.com (free tier is fine)
2. Run `supabase/migrations/0001_init.sql` in the SQL editor (or `supabase db push` with CLI)
3. Seed with `python scripts/seed_peptides.py` (requires `SUPABASE_URL` + service-role key)
4. Public `SELECT` is open via RLS; writes only work with the service-role key held by GitHub Actions

---

## Migrating off static data

MVP reads from `src/data/*.ts`. To migrate to Supabase:

1. Replace `getPeptides()` helpers in `src/data/peptides.ts` with `supabase.from("peptides").select(...)` calls in a server component or route handler
2. Static export still works — Next.js will fetch at **build time** and bake the data into HTML
3. Daily pipeline → Vercel deploy hook → rebuild → fresh data

---

## Deployment checklist

- [ ] Push to GitHub
- [ ] Import repo in Vercel (auto-detects Next.js)
- [ ] Set env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`
- [ ] Buy `peptidecodex.com`, point DNS (CNAME) to Vercel
- [ ] Submit `sitemap.xml` to Google Search Console
- [ ] Create Vercel deploy hook, store as `VERCEL_DEPLOY_HOOK` GitHub secret
- [ ] Add all pipeline API keys to GitHub Actions secrets

---

## Legal

Every page carries the classified-style disclaimer: information only, not
medical advice, anecdotal experiences are unverified. See `BUILD-SPEC.md` §11.
