"use client";

import { useState, useMemo } from "react";
import { peptides, getAllCategories } from "@/data/peptides";
import PeptideCard from "@/components/cards/PeptideCard";
import SearchBar from "@/components/ui/SearchBar";

type SortOption = "trending" | "alpha" | "experiences" | "research";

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

  return (
    <div className="space-y-6">
      <div className="border-brutal border-ink bg-paper-white p-6">
        <div className="window-chrome -mx-6 -mt-6 mb-4">
          <div className="window-dot bg-accent-red" />
          <div className="window-dot bg-yellow-400" />
          <div className="window-dot bg-positive" />
          <span className="ml-2 font-mono text-xs text-ink-faint">
            catalogue.db
          </span>
        </div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight">
          Peptide Catalogue_
        </h1>
        <p className="mt-1 text-sm text-ink-soft">
          All {peptides.length} peptides. Filter by category, sort by what
          matters.
        </p>
        <div className="mt-4">
          <SearchBar peptides={peptides} />
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveCategory(null)}
          className={`badge-brutal transition-colors ${
            !activeCategory
              ? "bg-ink text-white"
              : "bg-paper-white text-ink hover:bg-accent-lime"
          }`}
        >
          ALL ({peptides.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() =>
              setActiveCategory(activeCategory === cat ? null : cat)
            }
            className={`badge-brutal -rotate-1 transition-colors ${
              activeCategory === cat
                ? "bg-ink text-white"
                : "bg-paper-white text-ink hover:bg-accent-lime"
            }`}
          >
            {cat} ({peptides.filter((p) => p.category === cat).length})
          </button>
        ))}
      </div>

      {/* Sort Options */}
      <div className="flex items-center gap-2 font-mono text-xs">
        <span className="text-ink-faint">SORT:</span>
        {(
          [
            ["trending", "Trending"],
            ["alpha", "A-Z"],
            ["experiences", "Most Experiences"],
            ["research", "Most Research"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            onClick={() => setSortBy(value)}
            className={`border-brutal px-2 py-1 transition-colors ${
              sortBy === value
                ? "border-ink bg-accent-lime font-bold"
                : "border-transparent hover:border-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <PeptideCard key={p.slug} peptide={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-12 text-center font-mono text-ink-faint">
          No peptides found for this filter.
        </div>
      )}
    </div>
  );
}
