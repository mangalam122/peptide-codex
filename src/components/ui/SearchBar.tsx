"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";
import Link from "next/link";
import { Peptide } from "@/lib/types";

interface SearchBarProps {
  peptides: Peptide[];
}

export default function SearchBar({ peptides }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Peptide[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const fuse = useRef(
    new Fuse(peptides, {
      keys: [
        { name: "name", weight: 2 },
        { name: "alsoKnownAs", weight: 1.5 },
        { name: "category", weight: 1 },
        { name: "description", weight: 0.5 },
        { name: "commonUses", weight: 0.8 },
      ],
      threshold: 0.3,
      includeScore: true,
    })
  );

  useEffect(() => {
    fuse.current = new Fuse(peptides, {
      keys: [
        { name: "name", weight: 2 },
        { name: "alsoKnownAs", weight: 1.5 },
        { name: "category", weight: 1 },
        { name: "description", weight: 0.5 },
        { name: "commonUses", weight: 0.8 },
      ],
      threshold: 0.3,
      includeScore: true,
    });
  }, [peptides]);

  // Click outside to close
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Global keyboard shortcut: Cmd/Ctrl + K to focus search
  useEffect(() => {
    function handleGlobalKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleGlobalKey);
    return () => document.removeEventListener("keydown", handleGlobalKey);
  }, []);

  function handleSearch(value: string) {
    setQuery(value);
    setActiveIndex(-1);
    if (value.length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }
    const found = fuse.current.search(value).slice(0, 8);
    setResults(found.map((r) => r.item));
    setIsOpen(true);
  }

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!isOpen || results.length === 0) {
        if (e.key === "Escape") {
          setIsOpen(false);
          inputRef.current?.blur();
        }
        return;
      }

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setActiveIndex((prev) =>
            prev < results.length - 1 ? prev + 1 : 0
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          setActiveIndex((prev) =>
            prev > 0 ? prev - 1 : results.length - 1
          );
          break;
        case "Enter":
          e.preventDefault();
          if (activeIndex >= 0 && results[activeIndex]) {
            router.push(`/peptide/${results[activeIndex].slug}/`);
            setIsOpen(false);
            setQuery("");
            inputRef.current?.blur();
          }
          break;
        case "Escape":
          setIsOpen(false);
          setActiveIndex(-1);
          inputRef.current?.blur();
          break;
      }
    },
    [isOpen, results, activeIndex, router]
  );

  return (
    <div ref={ref} className="relative w-full max-w-md">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search peptides... (Ctrl+K)"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (results.length > 0) setIsOpen(true);
          }}
          className="w-full border-brutal border-ink bg-paper-white px-3 py-2 pr-16 font-mono text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:shadow-brutal-sm"
        />
        <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 border border-ink-faint bg-paper px-1.5 py-0.5 font-mono text-[10px] text-ink-faint">
          Ctrl+K
        </kbd>
      </div>
      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 z-50 mt-1 w-full border-brutal border-ink bg-paper-white shadow-brutal">
          {results.map((p, i) => (
            <Link
              key={p.slug}
              href={`/peptide/${p.slug}/`}
              onClick={() => {
                setIsOpen(false);
                setQuery("");
              }}
              className={`flex items-center gap-2 border-b border-ink-faint/30 px-3 py-2.5 font-mono text-sm transition-colors ${
                i === activeIndex
                  ? "bg-accent-lime text-[#1a1a1a]"
                  : "text-ink hover:bg-accent-lime/20"
              }`}
            >
              <span className="font-bold">{p.name}</span>
              <span className="ml-auto text-xs text-ink-faint">
                {p.category}
              </span>
            </Link>
          ))}
          <div className="px-3 py-1.5 font-mono text-[10px] text-ink-faint">
            ↑↓ navigate &middot; Enter select &middot; Esc close
          </div>
        </div>
      )}
      {isOpen && query.length >= 2 && results.length === 0 && (
        <div className="absolute top-full left-0 z-50 mt-1 w-full border-brutal border-ink bg-paper-white px-3 py-4 text-center font-mono text-sm text-ink-faint shadow-brutal">
          No peptides found for &ldquo;{query}&rdquo;
        </div>
      )}
    </div>
  );
}
