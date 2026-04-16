import Link from "next/link";
import { peptides, getTrendingPeptides } from "@/data/peptides";
import PeptideCard from "@/components/cards/PeptideCard";
import SearchBar from "@/components/ui/SearchBar";
import TrendIndicator from "@/components/ui/TrendIndicator";
import {
  JsonLd,
  generateWebsiteJsonLd,
  generateOrganizationJsonLd,
} from "@/lib/seo";

export default function HomePage() {
  const trending = getTrendingPeptides(6);
  const featured = peptides.slice(0, 6);

  return (
    <div className="space-y-12">
      <JsonLd data={generateWebsiteJsonLd()} />
      <JsonLd data={generateOrganizationJsonLd()} />
      {/* Hero */}
      <section className="border-brutal border-ink bg-paper-white p-6 md:p-10">
        <div className="window-chrome -mx-6 -mt-6 mb-6 md:-mx-10 md:-mt-10">
          <div className="window-dot bg-accent-red" />
          <div className="window-dot bg-yellow-400" />
          <div className="window-dot bg-positive" />
          <span className="ml-2 font-mono text-xs text-ink-faint">
            welcome.txt
          </span>
        </div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">
          The raw science database_
        </h1>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Community experiences from Reddit &amp; X. Simplified research papers.
          Trending peptide data. No corporate sponsors, no BS.{" "}
          <span className="highlighter font-bold">
            The punk zine of peptide science.
          </span>
        </p>
        <div className="mt-6">
          <SearchBar peptides={peptides} />
        </div>
        <div className="mt-4 flex gap-2">
          <Link
            href="/peptides/"
            className="badge-brutal bg-ink text-white hover:bg-accent-red"
          >
            Browse Catalogue
          </Link>
          <Link
            href="/learn/"
            className="badge-brutal bg-accent-lime text-ink hover:bg-accent-red hover:text-white"
          >
            What are peptides?
          </Link>
        </div>
      </section>

      {/* Trending Bar */}
      <section>
        <h2 className="section-heading mb-4">&#128293; Trending Now</h2>
        <div className="flex flex-wrap gap-2">
          {trending.map((p) => (
            <Link
              key={p.slug}
              href={`/peptide/${p.slug}/`}
              className="inline-flex items-center gap-2 border-brutal border-ink bg-paper-white px-3 py-2 font-mono text-sm font-bold transition-all hover:-translate-y-0.5 hover:shadow-brutal"
            >
              {p.name}
              <TrendIndicator value={p.trendingScore} />
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Peptides */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="section-heading">Featured Peptides</h2>
          <Link
            href="/peptides/"
            className="font-mono text-xs font-bold text-accent-blue underline"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <PeptideCard key={p.slug} peptide={p} />
          ))}
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-brutal border-ink bg-ink p-6 text-white">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="text-center">
            <div className="font-mono text-2xl font-bold text-accent-lime">
              {peptides.length}
            </div>
            <div className="mt-1 font-mono text-xs uppercase text-white/60">
              Peptides
            </div>
          </div>
          <div className="text-center">
            <div className="font-mono text-2xl font-bold text-accent-lime">
              {peptides.reduce((sum, p) => sum + p.experienceCount, 0).toLocaleString()}
            </div>
            <div className="mt-1 font-mono text-xs uppercase text-white/60">
              Experiences
            </div>
          </div>
          <div className="text-center">
            <div className="font-mono text-2xl font-bold text-accent-lime">
              {peptides.reduce((sum, p) => sum + p.paperCount, 0).toLocaleString()}
            </div>
            <div className="mt-1 font-mono text-xs uppercase text-white/60">
              Research Papers
            </div>
          </div>
          <div className="text-center">
            <div className="font-mono text-2xl font-bold text-accent-lime">
              2
            </div>
            <div className="mt-1 font-mono text-xs uppercase text-white/60">
              Sources (Reddit + X)
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="disclaimer-box">
        <p className="font-bold uppercase">
          &#9888; CLASSIFIED — FOR INFORMATIONAL PURPOSES ONLY
        </p>
        <p className="mt-1">
          This is not medical advice. Consult a healthcare professional before
          making any health decisions.
        </p>
      </div>
    </div>
  );
}
