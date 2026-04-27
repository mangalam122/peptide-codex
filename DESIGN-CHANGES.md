# THE PEPTIDE CODEX — DESIGN REFINEMENT SPEC

**Version:** 1.0 — DESIGN UPDATE DOCUMENT
**Date:** April 2026
**Purpose:** Design refinement of the existing neobrutalist build. The aesthetic direction stays — raw, monospace, anti-corporate — but we evolve it into something more **editorial and typographically refined**, closer to a classified research dossier than a punk zine. This document is designed to be handed directly to Claude Code.

**Critical read for Claude Code:** do NOT rebuild components from scratch. This is a *refinement pass* on existing files. Every section below either updates an existing file or adds a small, well-defined piece. Preserve all data models, page routing, and logic.

---

## 0. EXECUTION ORDER (for Claude Code)

Work through these in this exact order. Each phase should be a separate commit:

1. **Phase 1 — Foundation:** §2 (tokens + globals.css) + §3 (fonts)
2. **Phase 2 — Layout shells:** §4 (NavBar) + §5 (Footer) + §6 (Ticker)
3. **Phase 3 — Homepage:** §7 (Hero) + §8 (Stats grid)
4. **Phase 4 — Catalogue:** §9 (PeptideCard redesign) + §10 (Filter bar refinement)
5. **Phase 5 — Detail page:** §11 (Peptide detail layout) + §12 (EvidenceBar component — NEW)
6. **Phase 6 — Research:** §13 (PaperCard redesign) + §14 (**NEW: Official paper links**)
7. **Phase 7 — Responsive:** §15 (mobile rules — final sweep across all components)
8. **Phase 8 — Polish:** §16 (motion + micro-interactions)

---

## 1. DESIGN GOALS (the "why")

The current build is functional and correctly neobrutalist. The refinement targets four specific weaknesses:

1. **Typography needs more hierarchy.** Everything is roughly the same size. Hero titles should be *dramatic*.
2. **The site is text-heavy with no photography** — so typography, grid structure, and negative space must do 100% of the visual work. Current layout has too much visual "noise" for too little breathing room.
3. **Mobile experience is an afterthought.** Tilted badges, 2-column grids, and 4px brutal shadows don't scale down cleanly. We address this explicitly.
4. **Official research paper links aren't surfaced.** Users should be able to reach PubMed / DOI / journal pages in one click from each peptide entry.

**Aesthetic anchor:** imagine a declassified government research dossier from 1978, redesigned by a modern Japanese minimalist. Lab-paper cream, monospace for data, humanist sans for long-form reading, hard borders, restrained accents.

---

## 2. DESIGN TOKENS — UPDATE

### 2.1 Update `tailwind.config.ts`

Add to the `theme.extend` block (keep everything that's already there):

```ts
fontFamily: {
  mono: ["'Space Mono'", "'Courier New'", "monospace"],       // UPDATED — was Courier New only
  display: ["'Space Mono'", "'Courier New'", "monospace"],    // UPDATED — no more Arial Black
  body: ["'DM Sans'", "system-ui", "sans-serif"],             // NEW — humanist body
  serif: ["'Instrument Serif'", "Georgia", "serif"],          // NEW — rare editorial moments
},
fontSize: {
  // Fluid scale using clamp — scales smoothly between mobile and desktop
  "display-xl": ["clamp(2.5rem, 6vw, 4.75rem)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
  "display-lg": ["clamp(2rem, 4.5vw, 3.5rem)", { lineHeight: "1.0", letterSpacing: "-0.02em" }],
  "display-md": ["clamp(1.5rem, 3vw, 2.25rem)", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
  "eyebrow":    ["0.6875rem", { lineHeight: "1", letterSpacing: "0.2em" }],   // 11px, UPPERCASE labels
  "micro":      ["0.625rem",  { lineHeight: "1", letterSpacing: "0.15em" }],  // 10px, ALL CAPS
},
spacing: {
  "section":   "clamp(3rem, 6vw, 5rem)",    // vertical section padding, responsive
  "gutter":    "clamp(1.25rem, 3vw, 2.5rem)", // horizontal page padding, responsive
},
borderWidth: {
  brutal:    "2px",
  "brutal-sm": "1px",    // NEW — for inner dividers and refined elements
},
boxShadow: {
  brutal:     "4px 4px 0px 0px var(--shadow-color)",
  "brutal-sm": "2px 2px 0px 0px var(--shadow-color)",
  "brutal-lg": "6px 6px 0px 0px var(--shadow-color)",  // NEW — for featured cards
},
animation: {
  "ticker":    "ticker 40s linear infinite",
  "grow-bar":  "growBar 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards",
  "fade-up":   "fadeUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards",
},
keyframes: {
  ticker:  { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
  growBar: { from: { transform: "scaleX(0)" },     to: { transform: "scaleX(1)" } },
  fadeUp:  { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "translateY(0)" } },
},
```

**Do NOT remove** any existing color, fontFamily, or boxShadow entries from the current config — these are additions.

---

## 3. FONT LOADING

### 3.1 Update `src/app/layout.tsx`

Replace the font setup with `next/font/google`:

```tsx
import { Space_Mono, DM_Sans, Instrument_Serif } from "next/font/google";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
```

On the `<html>` tag add all three variables:
```tsx
<html lang="en" className={`${spaceMono.variable} ${dmSans.variable} ${instrumentSerif.variable}`}>
```

On `<body>` default to mono (the site's voice):
```tsx
<body className="font-mono bg-paper text-ink antialiased">
```

### 3.2 Update `src/app/globals.css`

Replace the default font-family in `body` with the CSS variable. Add these utility classes after Tailwind directives:

```css
@layer base {
  html { scroll-behavior: smooth; }
  body {
    font-family: var(--font-mono), "Courier New", monospace;
    font-size: 14px;
    line-height: 1.65;
    -webkit-font-smoothing: antialiased;
  }
  ::selection { background: var(--accent-lime); color: var(--ink); }
}

@layer components {
  /* Use this for any paragraph of prose longer than 2 sentences */
  .prose-body {
    font-family: var(--font-body), system-ui, sans-serif;
    font-weight: 300;
    font-size: 15px;
    line-height: 1.75;
    color: var(--ink-soft);
  }

  /* Use this for the one editorial pull-quote per page */
  .prose-editorial {
    font-family: var(--font-serif), Georgia, serif;
    font-style: italic;
    font-size: clamp(1.25rem, 2.2vw, 1.75rem);
    line-height: 1.35;
    color: var(--ink);
  }

  /* Shared section header pattern */
  .section-label {
    @apply text-eyebrow uppercase font-bold text-ink-soft;
  }

  /* Hard-border divider line used everywhere */
  .rule { @apply border-t border-ink/15; }
  .rule-heavy { @apply border-t-2 border-ink; }
}
```

---

## 4. NAVBAR — REFINE

### 4.1 Update `src/components/layout/NavBar.tsx`

**Current problem:** the window-chrome-with-dots header is charming but eats vertical space on mobile, and the tilted logo feels dated.

**New design:**
- Horizontal bar, 56px tall on desktop, 52px on mobile
- `border-bottom: 2px solid var(--ink)`, sticky top
- Background: `var(--bg-paper)` with `backdrop-filter: blur(8px)` so scrolled content slightly shows through
- Left: wordmark `PEPTIDE_CODEX` in Space Mono 700, 13px, `letter-spacing: 0.12em`, with the underscore in `--accent-red`
- Center (desktop only): nav links — `Database · Research · Learn · Trending · Community` — Space Mono 11px UPPERCASE, `letter-spacing: 0.1em`, color `var(--ink-soft)`, hover `var(--ink)`, active route gets a 2px lime underline with 2px offset
- Right: `[MVP]` tag + dark-mode toggle

**Mobile (<768px):**
- Hide center links
- Add hamburger icon (2px strokes, 18×14px) on right, before the tag
- Hamburger opens a full-screen overlay with links stacked vertically, each link 32px tall, Space Mono 18px, divided by `--ink` 1px rules
- Close button top-right of overlay

**JSX skeleton (replace existing):**
```tsx
<nav className="sticky top-0 z-50 flex h-14 items-center justify-between border-b-brutal border-ink bg-paper/90 px-gutter backdrop-blur-sm md:h-14">
  <Link href="/" className="font-mono text-[13px] font-bold tracking-[0.12em]">
    PEPTIDE<span className="text-accent-red">_</span>CODEX
  </Link>

  <ul className="hidden items-center gap-8 md:flex">
    {NAV_LINKS.map(link => (
      <li key={link.href}>
        <Link
          href={link.href}
          className={cn(
            "text-[11px] uppercase tracking-[0.1em] text-ink-soft transition-colors hover:text-ink",
            pathname === link.href && "text-ink underline decoration-accent-lime decoration-2 underline-offset-[6px]"
          )}
        >
          {link.label}
        </Link>
      </li>
    ))}
  </ul>

  <div className="flex items-center gap-3">
    <span className="hidden bg-ink px-2 py-0.5 text-[10px] tracking-[0.08em] text-paper md:inline-block">MVP</span>
    <DarkModeToggle />
    <button className="md:hidden" onClick={() => setMobileOpen(true)} aria-label="Menu">
      <MenuIcon />
    </button>
  </div>

  {mobileOpen && <MobileNavOverlay onClose={() => setMobileOpen(false)} />}
</nav>
```

Remove the window-chrome dots from the NavBar entirely — they now live inside select card components (see §11), which is where that playful detail actually belongs.

---

## 5. FOOTER — REFINE

### 5.1 Update `src/components/layout/Footer.tsx`

Three-column grid on desktop, stacked on mobile. All text in Space Mono 11px, `--ink-soft`, `letter-spacing: 0.08em`, UPPERCASE.

```
┌──────────────────────────────────────────────────────────────┐  border-t-brutal
│                                                              │
│  PEPTIDE_CODEX            DATABASE          LEGAL            │
│  Independent research     All peptides      Not medical      │
│  archive since 2025       Trending          advice. Read     │
│                           Research          the full         │
│                           Learn             disclaimer →     │
│                                                              │
│  ────────────────────────────────────────────────────────   │  rule
│  © 2026 · peptidecodex.com · 30 compounds · 240+ papers     │
└──────────────────────────────────────────────────────────────┘
```

Use `grid-cols-1 md:grid-cols-3 gap-8` and add a bottom strip `mt-12 pt-6 border-t border-ink/15` with single-line credits.

---

## 6. TICKER BANNER — NEW COMPONENT

### 6.1 Create `src/components/layout/Ticker.tsx`

A horizontal scrolling banner that sits immediately below the NavBar on the homepage only. It replaces the "featured stamps" area with something more alive and appropriate for a text-heavy site.

**Visual:**
- Height: 40px
- Background: `var(--ink)` (near-black)
- Text color: `var(--bg-paper)` (cream)
- Font: Space Mono 11px, `letter-spacing: 0.12em`, UPPERCASE
- Content: rolling list of peptide names separated by `✦` in `--accent-red`
- Duplicated content inside to allow seamless `translateX(-50%)` loop
- Pause on hover

**Implementation:**
```tsx
export default function Ticker({ peptides }: { peptides: string[] }) {
  const doubled = [...peptides, ...peptides];
  return (
    <div className="overflow-hidden border-b-brutal border-ink bg-ink py-2.5">
      <div className="inline-block animate-ticker whitespace-nowrap hover:[animation-play-state:paused]">
        {doubled.map((name, i) => (
          <span key={i} className="font-mono text-[11px] uppercase tracking-[0.12em] text-paper">
            {name}
            <span className="mx-6 text-accent-red">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
```

Use on homepage only. Pass in roughly 14–20 compound names.

---

## 7. HERO SECTION — REDESIGN (Homepage)

### 7.1 Update `src/app/page.tsx` hero block

**Current problem:** existing hero doesn't use typography scale dramatically enough, and has too many equal-weight CTAs.

**New layout (desktop):**
- Two-column grid, `grid-cols-[1fr_320px]`, `gap-12`
- Left column: eyebrow → giant display title → body lede
- Right column: the "meta card" — a bordered box of stats
- Section has `py-section px-gutter`, border-bottom 1px `ink/15`

**Typography:**
- Eyebrow: `text-eyebrow uppercase text-accent-red font-bold mb-5` → *"Research Database · Est. 2025 · peptidecodex.com"*
- Title: `text-display-xl font-mono font-bold mb-6`
  - Line 1: "The Open"
  - Line 2: `<span className="text-accent-red">Peptide</span>`
  - Line 3: "Reference."
- Body: `prose-body max-w-xl` — two sentences describing the mission

**Right column — Meta Card:**

```tsx
<aside className="border-brutal-sm border-ink/30 bg-paper-white p-6">
  {[
    ["Compounds", "30", true],
    ["Research Papers", "240+", false],
    ["Categories", "8", false],
    ["Last Updated", "Apr 2026", false],
    ["Status", "MVP Live", true],
  ].map(([label, value, accent], i, arr) => (
    <div
      key={label}
      className={cn(
        "flex items-center justify-between py-2.5",
        i < arr.length - 1 && "border-b border-ink/15"
      )}
    >
      <span className="text-[11px] uppercase tracking-[0.1em] text-ink-faint">{label}</span>
      <span className={cn("font-bold text-sm", accent && "text-accent-red")}>{value}</span>
    </div>
  ))}
</aside>
```

**Mobile:** stacks single-column, meta card goes full-width below the title.

---

## 8. HOMEPAGE STATS / FEATURED SECTION

### 8.1 Replace existing card grid sections with editorial structure

Below the hero, the homepage should read top-to-bottom as an **editorial page**, not a dashboard:

1. **Ticker** (§6)
2. **Hero** (§7)
3. **"Trending This Week"** — horizontal scroll row of 8 peptide cards, compact variant (see §9.2)
4. **"Entry of the Week"** — full-width featured peptide (see §11 deep-dive layout, but as a preview)
5. **"Recent Research"** — vertical list of 5 paper cards (see §13)
6. **"Browse the Codex"** — CTA band, black background, cream text, single large link to `/peptides`

Each section separated by `section-label` eyebrow → content → `rule` divider.

---

## 9. PEPTIDE CARD — REDESIGN

### 9.1 Update `src/components/cards/PeptideCard.tsx`

**Current problems:** the card uses tilted badges that feel too informal for a reference site; the shadow-on-hover is heavy; the content density is uneven.

**New design — default variant:**

```
┌─────────────────────────────────┐  ← 1px solid ink/20 (no shadow at rest)
│  PC-001 · HEALING               │  ← eyebrow style, 10px
│                                 │
│  BPC-157                        │  ← Space Mono 700, 22px, tight tracking
│  Body Protective Compound       │  ← 11px italic, accent-red
│                                 │
│  Derived from gastric juice.    │  ← DM Sans 300, 13px, line-height 1.65
│  Accelerates healing of muscle, │     max 3 lines, truncate with ellipsis
│  tendon, and gut tissue...      │
│                                 │
│  ┌POPULAR┐ ┌TENDON┐ ┌GUT┐      │  ← NOT tilted. 1px border. 9px mono.
│                                 │
│  ─────────────────────────────  │  ← 1px rule
│  47 EXP  ·  12 PAPERS  ·  +23%  │  ← meta row, 10px mono UPPERCASE
└─────────────────────────────────┘
```

**Hover state:**
- Left border grows to `3px solid var(--accent-red)` (no translate, no shadow)
- Background shifts from `paper-white` to pure `#ffffff` (in light mode) / `#2a2a28` (dark mode)
- Transition: 150ms ease-out on both

**Full component:**
```tsx
export default function PeptideCard({ peptide }: { peptide: Peptide }) {
  return (
    <Link
      href={`/peptide/${peptide.slug}`}
      className="group relative block border-brutal-sm border-ink/20 bg-paper-white p-6 transition-colors hover:bg-white"
    >
      <span className="absolute left-0 top-0 h-full w-0 bg-accent-red transition-[width] duration-150 group-hover:w-[3px]" />

      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
        {peptide.id} · {peptide.category}
      </p>

      <h3 className="mb-1 font-mono text-[22px] font-bold leading-[1.1] tracking-tight">
        {peptide.name}
      </h3>

      {peptide.alsoKnownAs?.[0] && (
        <p className="mb-4 text-[11px] italic text-accent-red">
          {peptide.alsoKnownAs[0]}
        </p>
      )}

      <p className="mb-5 line-clamp-3 font-body text-[13px] font-light leading-[1.65] text-ink-soft">
        {peptide.description}
      </p>

      <div className="mb-5 flex flex-wrap gap-1.5">
        {peptide.trending && <Tag variant="highlight">Popular</Tag>}
        {peptide.commonUses?.slice(0, 3).map(use => (
          <Tag key={use}>{use}</Tag>
        ))}
      </div>

      <div className="border-t border-ink/15 pt-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
          {peptide.experienceCount} exp · {peptide.paperCount} papers · {peptide.trendDelta}
        </p>
      </div>
    </Link>
  );
}
```

### 9.2 Create `Tag` subcomponent (inline or `src/components/ui/Tag.tsx`)

```tsx
export function Tag({
  children,
  variant = "default",
}: {
  children: ReactNode;
  variant?: "default" | "highlight";
}) {
  return (
    <span
      className={cn(
        "inline-block border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]",
        variant === "default" && "border-ink/20 text-ink-faint",
        variant === "highlight" && "border-transparent bg-accent-lime text-ink"
      )}
    >
      {children}
    </span>
  );
}
```

**Kill the `-rotate-1` / `-rotate-2` tilts on tags everywhere.** Tilting is reserved now for ONE place: the `TrustBadge` stamp in §11.

### 9.3 Compact variant (for homepage trending row)

Same structure but:
- No description text
- No category tags
- Smaller padding (`p-4`)
- Fixed width `w-[260px]` for horizontal scroll
- Only shows: eyebrow, name, alias, meta row

Add a `variant?: "default" | "compact"` prop.

---

## 10. FILTER BAR — REFINE

### 10.1 Update the category filter row in `src/app/peptides/page.tsx`

**Replace tilted badge buttons** with pill-shaped filters that feel like lab tags without the forced playfulness:

```tsx
<div className="flex flex-wrap gap-2">
  <FilterButton active={!activeCategory} onClick={() => setActiveCategory(null)}>
    All ({peptides.length})
  </FilterButton>
  {categories.map(cat => (
    <FilterButton
      key={cat}
      active={activeCategory === cat}
      onClick={() => setActiveCategory(prev => prev === cat ? null : cat)}
    >
      {cat} ({peptides.filter(p => p.category === cat).length})
    </FilterButton>
  ))}
</div>
```

`FilterButton` component:
```tsx
function FilterButton({ active, ...props }) {
  return (
    <button
      {...props}
      className={cn(
        "border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-all",
        active
          ? "border-ink bg-ink text-paper"
          : "border-ink/20 bg-transparent text-ink-soft hover:border-ink hover:text-ink"
      )}
    />
  );
}
```

No rotation. No lime fill on hover. The INK-on-CREAM contrast is enough.

### 10.2 Sort row

Keep the sort row, but match the same FilterButton styling for visual consistency. Drop the lime accent on the active state — make it `border-ink bg-ink text-paper` to match.

---

## 11. PEPTIDE DETAIL PAGE — REDESIGN

### 11.1 Update `src/app/peptide/[slug]/page.tsx`

This is the most important page for SEO and for user trust. Current tabbed layout should be replaced with a **scroll-based editorial layout**.

**Top — Header band:**
- Border-brutal top and bottom
- Background: `var(--bg-paper)` (same as body — no contrasting stripe)
- Left column (2/3): eyebrow (`PC-001 · CATEGORY · SLUG`), h1 peptide name (`text-display-lg`), italic alias line in `--accent-red`, molecular formula in small mono italic
- Right column (1/3): evidence tier badges (non-tilted, see §11.3) + TrustBadge (this is THE one tilted element)

**Below header — two-column layout (desktop):**

```
┌──────────────────────────────────────────────────────────┐
│  LEFT (2/3 width) — long-form content                    │
│                                                          │
│  ## Overview          (section-label eyebrow)            │
│  Long prose paragraphs in prose-body.                    │
│                                                          │
│  ## Mechanism                                            │
│  Long prose.                                             │
│                                                          │
│  ## Research Summary                                     │
│  [PaperCard list with official links — see §14]          │
│                                                          │
│  ## Community Experience                                 │
│  [ExperienceCard list]                                   │
│                                                          │
│  ## Related Peptides                                     │
│                                                          │
└──────────────────────────────────────────────────────────┘
┌──────────────────────────────┐
│  RIGHT (1/3 width) — sticky  │
│                              │
│  Spec Table (§11.2)          │
│                              │
│  Evidence Bars (§12)         │
│                              │
│  Quick Links                 │
│  → PubMed search             │
│  → Full papers list          │
│  → Community threads         │
│                              │
│  Disclaimer box              │
└──────────────────────────────┘
```

**Desktop grid:** `grid-cols-1 lg:grid-cols-[1fr_320px] gap-12`
**Right column:** `lg:sticky lg:top-20` (accounts for navbar height)
**Mobile:** right column becomes a horizontal-scrollable card row below the header, sticky nothing.

### 11.2 Spec Table (right column)

```tsx
<table className="w-full text-[12px]">
  <tbody>
    {[
      ["Category", peptide.category],
      ["Origin", peptide.origin],
      ["Route", peptide.route],
      ["Half-life", peptide.halfLife],
      ["Evidence", peptide.evidenceSummary],
      ["Typical dose", peptide.dosageRange],
      ["Molecular weight", peptide.molecularWeight],
      ["Sequence", peptide.sequence],
    ].map(([label, value]) => (
      <tr key={label} className="border-b border-ink/15 last:border-b-0">
        <td className="py-2.5 pr-3 align-top text-[10px] uppercase tracking-[0.1em] text-ink-faint w-[40%]">
          {label}
        </td>
        <td className="py-2.5 align-top font-bold text-[13px] break-words">
          {value ?? "—"}
        </td>
      </tr>
    ))}
  </tbody>
</table>
```

### 11.3 Evidence badges — de-tilted

Current badges use colored fills with rotations. New version:
- 1px solid border in the semantic color
- Colored text (not white on color) on cream background
- No rotation
- Pill shape (`rounded-sm`, max 4px)

Example:
```tsx
<span className="border border-positive px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-positive">
  FDA Approved
</span>
```

The ONE exception that stays tilted: `TrustBadge` when rendered as a "stamp" on ExperienceCards. That's where the visual personality should concentrate — it's intentional: user-generated content IS looser than reference content.

---

## 12. EVIDENCE BARS — NEW COMPONENT

### 12.1 Create `src/components/ui/EvidenceBar.tsx`

Replaces the stacked evidence-tag list with an *at-a-glance visual* showing research strength across three axes. Lives in the detail page right column.

```tsx
type Props = {
  label: string;
  descriptor: string;       // "Very Strong", "Emerging", etc.
  percent: number;          // 0–100
  delay?: number;           // animation delay in ms
};

export default function EvidenceBar({ label, descriptor, percent, delay = 0 }: Props) {
  return (
    <div className="mb-3">
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">{label}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink">{descriptor}</span>
      </div>
      <div className="h-[6px] bg-ink/15">
        <div
          className="h-full origin-left scale-x-0 bg-accent-red animate-grow-bar"
          style={{ width: `${percent}%`, animationDelay: `${delay}ms` }}
        />
      </div>
    </div>
  );
}
```

Usage on detail page:
```tsx
<div className="mt-6 space-y-3">
  <h3 className="section-label mb-3">Evidence Strength</h3>
  <EvidenceBar label="Animal Evidence" descriptor="Very Strong" percent={90} delay={200} />
  <EvidenceBar label="Human Evidence" descriptor="Emerging" percent={30} delay={400} />
  <EvidenceBar label="Community Enthusiasm" descriptor="Very High" percent={85} delay={600} />
</div>
```

---

## 13. PAPER CARD — REDESIGN

### 13.1 Update `src/components/cards/PaperCard.tsx`

**Current problem:** paper cards look too similar to peptide cards — they should read more like citations in a proper bibliography.

**New design — grid row variant:**

```tsx
<li className="grid grid-cols-[72px_1fr_auto] items-start gap-6 border-b border-ink/15 py-5 last:border-b-0">
  {/* Year, displayed as oversized greyed number */}
  <div className="font-mono text-[28px] font-bold leading-none text-ink/25">
    {paper.year}
  </div>

  {/* Title + meta + official links */}
  <div className="min-w-0">
    <h4 className="mb-1 font-body text-[14px] font-medium leading-[1.4]">
      {paper.title}
    </h4>
    <p className="mb-2 font-mono text-[11px] tracking-[0.04em] text-ink-faint">
      {paper.authors.slice(0, 2).join(", ")}
      {paper.authors.length > 2 && " et al."} · {paper.journal}
    </p>

    {/* OFFICIAL LINKS ROW — see §14 */}
    <PaperOfficialLinks paper={paper} />
  </div>

  {/* Evidence type badge */}
  <span className={cn(
    "shrink-0 border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]",
    paper.evidenceLevel === "human"   && "border-accent-red text-accent-red",
    paper.evidenceLevel === "animal"  && "border-ink-faint text-ink-faint",
    paper.evidenceLevel === "invitro" && "border-positive/70 text-positive",
    paper.evidenceLevel === "meta"    && "border-accent-purple text-accent-purple",
  )}>
    {paper.evidenceLevel}
  </span>
</li>
```

---

## 14. OFFICIAL PAPER LINKS — NEW FEATURE

**This is a new requirement.** Every research paper associated with every peptide must surface clickable links to its original source. Users need to be able to reach the real paper in one click.

### 14.1 Update the `Paper` type in `src/lib/types.ts`

```ts
export interface Paper {
  id: string;
  peptideId: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  publishedDate: string;
  evidenceLevel: "meta" | "human" | "animal" | "invitro" | "fda";
  plainSummary: string;
  keyFindings: string[];
  limitations: string[];

  // ===== OFFICIAL LINKS (NEW) =====
  doi?: string;                // e.g. "10.1016/j.cphs.2018.03.007"
  pubmedId?: string;           // e.g. "30479130"
  pmcId?: string;              // e.g. "PMC6301067" (for free-full-text papers)
  journalUrl?: string;         // Direct link to publisher page, optional
  sourceUrl?: string;          // Fallback URL if above are unavailable
}
```

### 14.2 Create `src/lib/paperLinks.ts`

Small utility to build canonical URLs from identifiers. This avoids hardcoding URLs everywhere.

```ts
import { Paper } from "./types";

export type OfficialLink = {
  label: "DOI" | "PubMed" | "PMC Full Text" | "Journal" | "Source";
  url: string;
  primary?: boolean;  // used for the "main" link styling
};

export function getOfficialLinks(paper: Paper): OfficialLink[] {
  const links: OfficialLink[] = [];

  if (paper.doi) {
    links.push({
      label: "DOI",
      url: `https://doi.org/${paper.doi}`,
      primary: true,
    });
  }

  if (paper.pubmedId) {
    links.push({
      label: "PubMed",
      url: `https://pubmed.ncbi.nlm.nih.gov/${paper.pubmedId}/`,
      primary: !paper.doi,
    });
  }

  if (paper.pmcId) {
    links.push({
      label: "PMC Full Text",
      url: `https://www.ncbi.nlm.nih.gov/pmc/articles/${paper.pmcId}/`,
    });
  }

  if (paper.journalUrl) {
    links.push({ label: "Journal", url: paper.journalUrl });
  }

  if (links.length === 0 && paper.sourceUrl) {
    links.push({ label: "Source", url: paper.sourceUrl, primary: true });
  }

  return links;
}
```

### 14.3 Create `src/components/ui/PaperOfficialLinks.tsx`

Renders the links row as small pill-style links with arrow icons.

```tsx
import { ArrowUpRight } from "lucide-react";
import { Paper } from "@/lib/types";
import { getOfficialLinks } from "@/lib/paperLinks";
import { cn } from "@/lib/utils";

export default function PaperOfficialLinks({ paper }: { paper: Paper }) {
  const links = getOfficialLinks(paper);
  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {links.map(link => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "group inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
            link.primary
              ? "border-ink bg-ink text-paper hover:bg-accent-red hover:border-accent-red"
              : "border-ink/20 text-ink-soft hover:border-ink hover:text-ink"
          )}
          aria-label={`Open ${link.label} for ${paper.title}`}
        >
          {link.label}
          <ArrowUpRight className="h-2.5 w-2.5 transition-transform group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" strokeWidth={2.5} />
        </a>
      ))}
    </div>
  );
}
```

### 14.4 Update data seeding

In `src/data/peptides.ts` (or wherever paper objects are defined), ensure every paper entry now includes `doi` and `pubmedId` where known. For the 30 seeded peptides, populate these fields from real published research — DO NOT fabricate DOIs or PubMed IDs. If a field is unknown, leave it `undefined` — the link component handles missing values gracefully.

For each seeded peptide, include a minimum of **3 real papers with at least DOI or PubMed ID** populated. Priorities:
- BPC-157: Sikiric P. et al. papers (multiple verified DOIs exist)
- TB-500: Goldstein AL. et al.
- Semax: well-documented in Russian journals, often has DOI
- Semaglutide/Tirzepatide/Ozempic: FDA papers + NEJM trials
- Epithalon: Khavinson VK. et al.
- CJC-1295, Ipamorelin: growth hormone research literature

**For paper data Claude Code cannot verify**, leave DOI/PubMed ID fields empty and use `sourceUrl` pointing to a PubMed search URL as a graceful fallback, e.g.:
```ts
sourceUrl: `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(paper.title)}`
```

### 14.5 Where to show official links

1. **PaperCard** (§13) — shown inline under the meta row
2. **Peptide detail page research section** — each paper uses full PaperCard
3. **Homepage "Recent Research" block** — use PaperCard compact variant (hide `keyFindings`, keep official links row)

### 14.6 Add a "View all papers on PubMed" shortcut

On each peptide detail page, after the last research paper, add a bottom CTA:

```tsx
<a
  href={`https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(peptide.name)}`}
  target="_blank"
  rel="noopener noreferrer"
  className="mt-6 inline-flex items-center gap-2 border-brutal-sm border-ink bg-paper-white px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors hover:bg-ink hover:text-paper"
>
  View all {peptide.name} research on PubMed
  <ArrowUpRight className="h-3 w-3" strokeWidth={2.5} />
</a>
```

This gives users a "keep digging" escape hatch to the authoritative source.

---

## 15. RESPONSIVE RULES — COMPLETE MOBILE SPEC

### 15.1 Breakpoints (Tailwind defaults — do not change)
- `sm` 640px · `md` 768px · `lg` 1024px · `xl` 1280px

### 15.2 Page-level rules

| Element | Mobile (<768px) | Desktop (≥768px) |
|---|---|---|
| Page padding | `px-5` | `px-gutter` (responsive clamp) |
| Section padding vertical | `py-12` | `py-section` |
| NavBar height | 52px | 56px |
| Nav links | Hamburger overlay | Inline row |
| Hero layout | Single column, meta card below | Two-column grid |
| Hero title size | `clamp(2.5rem, 10vw, 3rem)` | `text-display-xl` |
| PeptideCard grid | 1 column | `sm:2 lg:3` |
| Detail page layout | Single column, spec table below header | Two-column with sticky right |
| Filter bar | Horizontal scroll (`overflow-x-auto`), no wrap | Wrap to multiple rows |
| Ticker | Smaller font (10px), faster animation (30s) | 11px, 40s |
| Footer | Stacked 1 column | 3 columns |

### 15.3 Touch targets

All interactive elements must be **minimum 44×44px** on touch devices. Specifically:
- Nav links in mobile overlay: `min-h-[48px]`
- FilterButtons on mobile: `py-2.5` minimum (gives ~42px tall)
- Paper official link pills: add `min-h-[32px]` and increase to `text-[11px]` on mobile for readability

### 15.4 Mobile-specific component tweaks

**PeptideCard on mobile:**
- Padding reduced to `p-5`
- Description `line-clamp-2` instead of 3
- Hover states become `:active` states (no hover on touch)
- `:active` state: left border animates in as same 3px red

**Ticker on mobile:**
- Remove hover-pause (doesn't apply)
- Increase gap between items: `mx-4` separators

**Detail page spec table on mobile:**
- Becomes a horizontal scroll row of "spec chip" cards: each label/value pair in a 140px-wide bordered box, scrolling horizontally

### 15.5 Disable tilted elements below `md`

Any remaining `rotate-*` classes must be wrapped with `md:` prefix:
```tsx
className="border-brutal md:-rotate-1"
```

Rotated elements below 480px wide look like layout bugs, not style.

### 15.6 Overflow guards

Add to `globals.css`:
```css
html, body { overflow-x: hidden; }
```

And audit every `grid-cols-*` usage to ensure children use `min-w-0` where they contain long text (peptide names, DOIs) — this prevents grid overflow on mobile.

---

## 16. MOTION + MICRO-INTERACTIONS

Keep this restrained. The site's voice is "serious reference" not "interactive toy."

### 16.1 Page-load sequence

On the homepage, stagger the hero elements in:
```css
.hero-eyebrow  { animation: fadeUp 0.5s ease-out 0.00s both; }
.hero-title    { animation: fadeUp 0.6s ease-out 0.10s both; }
.hero-body     { animation: fadeUp 0.5s ease-out 0.25s both; }
.hero-meta     { animation: fadeUp 0.5s ease-out 0.35s both; }
```

On detail pages, only the EvidenceBars animate in (staggered delays already in §12).

### 16.2 Hover / active states

- PeptideCard: 150ms ease-out on background and left-border
- FilterButton: 100ms ease-out on border and bg
- NavBar links: 150ms ease-out on color
- Paper official link: 120ms ease-out on bg, 200ms on arrow transform

### 16.3 `prefers-reduced-motion`

Respect it. Add to `globals.css`:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .animate-ticker { animation: none !important; }
}
```

Tickers are especially bad for motion-sensitive users — ensure it properly freezes.

---

## 17. DARK MODE — VERIFY

All changes above use CSS variables defined in globals.css. Ensure dark-mode equivalents exist for each new color usage:

```css
:root {
  --bg-paper: #f0ede4;
  --bg-white: #faf8f2;
  --ink: #1a1a1a;
  --ink-soft: #4a4a4a;
  --ink-faint: #8a8a7a;
  --accent-red: #ff3c00;
  --accent-lime: #ceff00;
  /* ...existing... */
}

.dark {
  --bg-paper: #1a1a18;
  --bg-white: #25251f;
  --ink: #f0ede4;
  --ink-soft: #c8c2b4;
  --ink-faint: #7a7870;
  --accent-red: #ff5a30;
  --accent-lime: #ceff00;
  /* ...existing... */
}
```

Test every new component in both modes before committing each phase.

---

## 18. ACCEPTANCE CRITERIA

Claude Code: the refactor is complete when ALL of these are true:

- [ ] Lighthouse mobile score ≥ 95 across all four metrics
- [ ] No horizontal scroll at any viewport between 320px and 1920px
- [ ] Every card component displays correctly in light and dark mode
- [ ] Every PeptideCard links correctly to `/peptide/[slug]`
- [ ] Every paper with a DOI or PubMed ID shows at least one clickable official link
- [ ] The "View all research on PubMed" CTA appears on every peptide detail page
- [ ] Tilted elements appear ONLY on TrustBadge stamps — nowhere else
- [ ] Keyboard navigation works: tab order is logical, focus states are visible (use `focus-visible:outline-2 focus-visible:outline-accent-lime focus-visible:outline-offset-2` as global rule)
- [ ] `prefers-reduced-motion` disables all animations including the ticker
- [ ] The site still feels distinctly neobrutalist — not a generic minimalist site

---

## 19. OUT OF SCOPE FOR THIS PASS

Explicitly DO NOT touch these in this redesign:
- The data scraping pipeline (`scripts/*.py`)
- GitHub Actions workflow
- Supabase schema
- Seed data content (only add `doi`/`pubmedId` fields per §14.4)
- SEO metadata generators
- Search / Fuse.js logic

These are working and don't need visual changes.

---

## END OF SPEC

Claude Code: work through the phases in §0 in order. Open a new branch `design/v2-refinement`, commit after each phase, push at the end for review. Ask clarifying questions before guessing — in particular around any existing component prop shapes that might conflict with the new JSX shown here.
