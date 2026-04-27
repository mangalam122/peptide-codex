"use client";

import { useState, useMemo } from "react";
import { peptides, getAllCategories } from "@/data/peptides";
import PeptideCard from "@/components/cards/PeptideCard";
import SearchBar from "@/components/ui/SearchBar";
import { cn } from "@/lib/utils";

type SortOption = "trending" | "alpha" | "experiences" | "research";

function FilterButton({
  active,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      {...props}
      className={cn(
        "shrink-0 border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors md:py-1.5",
        active
          ? "border-ink bg-ink text-paper"
          : "border-ink/20 bg-transparent text-ink-soft hover:border-ink hover:text-ink"
      )}
    >
      {children}
    </button>
  );
}

export default function PeptidesPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("trending");
  const categories = getAllCategories();

  const filtered = useMemo(() => {
    const result = activeCategory
      ? peptides.filter((p) => p.category === activeCategory)
      : [...peptides];

    switch (sortBy) {
      case "trending":
        result.sort((a, b) => b.trendingScore - a.trendingScore);
        break;
      case "alpha":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "experiences":
        result.sort((a, b) => b.experienceCount - a.experienceCount);
        break;
      case "research":
        result.sort((a, b) => b.paperCount - a.paperCount);
        break;
    }
    return result;
  }, [activeCategory, sortBy]);

  const sortOptions: Array<[SortOption, string]> = [
    ["trending", "Trending"],
    ["alpha", "A–Z"],
    ["experiences", "Most Experiences"],
    ["research", "Most Research"],
  ];

  return (
    <div>
      {/* Page header */}
      <section className="border-b border-ink/15 pb-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-red">
          Index &middot; {peptides.length} entries
        </p>
        <h1 className="mb-4 font-mono text-display-lg font-bold leading-[1.0]">
          The Catalogue.
        </h1>
        <p className="prose-body mb-8 max-w-xl">
          Every peptide in the codex. Filter by category, sort by what matters
          to you. Each entry links through to a full research dossier.
        </p>
        <div className="max-w-xl">
          <SearchBar peptides={peptides} />
        </div>
      </section>

      {/* Filters */}
      <section className="py-8">
        <p className="section-label mb-3">Filter</p>
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
          <FilterButton
            active={!activeCategory}
            onClick={() => setActiveCategory(null)}
          >
            All ({peptides.length})
          </FilterButton>
          {categories.map((cat) => (
            <FilterButton
              key={cat}
              active={activeCategory === cat}
              onClick={() =>
                setActiveCategory(activeCategory === cat ? null : cat)
              }
            >
              {cat} ({peptides.filter((p) => p.category === cat).length})
            </FilterButton>
          ))}
        </div>

        <div className="mt-5">
          <p className="section-label mb-3">Sort</p>
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
            {sortOptions.map(([value, label]) => (
              <FilterButton
                key={value}
                active={sortBy === value}
                onClick={() => setSortBy(value)}
              >
                {label}
              </FilterButton>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-section">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PeptideCard key={p.slug} peptide={p} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-faint">
              No peptides match this filter.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
