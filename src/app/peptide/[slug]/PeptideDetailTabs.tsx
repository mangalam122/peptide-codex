"use client";

import { useState } from "react";
import { Peptide, Experience, Paper } from "@/lib/types";
import ExperienceCard from "@/components/cards/ExperienceCard";
import PaperCard from "@/components/cards/PaperCard";
import TrendLine from "@/components/charts/TrendLine";
import SentimentPie from "@/components/charts/SentimentPie";
import MentionBar from "@/components/charts/MentionBar";
import Link from "next/link";

type Tab = "overview" | "research" | "experiences" | "trends";

interface Props {
  peptide: Peptide;
  experiences: Experience[];
  papers: Paper[];
  relatedPeptides: (Peptide | undefined)[];
}

// Generate mock trend data from peptide stats
function generateTrendData(peptide: Peptide) {
  const base = peptide.mentionCount30d / 30;
  return Array.from({ length: 30 }, (_, i) => ({
    date: `Day ${i + 1}`,
    mentions: Math.round(base * (0.7 + Math.random() * 0.6)),
  }));
}

function generateMentionData(peptide: Peptide) {
  const total = peptide.mentionCount30d;
  return [
    {
      name: "Week 1",
      reddit: Math.round(total * 0.15),
      twitter: Math.round(total * 0.08),
      pubmed: Math.round(total * 0.02),
    },
    {
      name: "Week 2",
      reddit: Math.round(total * 0.13),
      twitter: Math.round(total * 0.07),
      pubmed: Math.round(total * 0.01),
    },
    {
      name: "Week 3",
      reddit: Math.round(total * 0.16),
      twitter: Math.round(total * 0.09),
      pubmed: Math.round(total * 0.03),
    },
    {
      name: "Week 4",
      reddit: Math.round(total * 0.14),
      twitter: Math.round(total * 0.10),
      pubmed: Math.round(total * 0.02),
    },
  ];
}

export default function PeptideDetailTabs({
  peptide,
  experiences,
  papers,
  relatedPeptides,
}: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const tabs: { key: Tab; label: string; count?: number }[] = [
    { key: "overview", label: "Overview" },
    { key: "research", label: "Research", count: papers.length },
    { key: "experiences", label: "Experiences", count: experiences.length },
    { key: "trends", label: "Trends" },
  ];

  return (
    <div>
      {/* Tab Bar */}
      <div className="flex border-brutal border-ink bg-paper-white">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 px-4 py-3 font-mono text-xs font-bold uppercase tracking-wide transition-colors ${
              activeTab === tab.key
                ? "bg-ink text-white"
                : "text-ink-soft hover:bg-accent-lime/30"
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className="ml-1 text-ink-faint">({tab.count})</span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-4">
        {activeTab === "overview" && (
          <OverviewTab peptide={peptide} relatedPeptides={relatedPeptides} />
        )}
        {activeTab === "research" && <ResearchTab papers={papers} />}
        {activeTab === "experiences" && (
          <ExperiencesTab experiences={experiences} />
        )}
        {activeTab === "trends" && <TrendsTab peptide={peptide} />}
      </div>
    </div>
  );
}

function OverviewTab({
  peptide,
  relatedPeptides,
}: {
  peptide: Peptide;
  relatedPeptides: (Peptide | undefined)[];
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {/* Mechanism */}
      {peptide.mechanism && (
        <div className="card-brutal lg:col-span-2">
          <h3 className="section-heading mb-2">Mechanism of Action</h3>
          <p className="text-sm text-ink-soft">{peptide.mechanism}</p>
        </div>
      )}

      {/* Common Uses */}
      <div className="card-brutal">
        <h3 className="section-heading mb-2">Common Uses</h3>
        <div className="flex flex-wrap gap-1">
          {peptide.commonUses.map((use) => (
            <span key={use} className="badge-brutal bg-accent-lime/30">
              {use}
            </span>
          ))}
        </div>
      </div>

      {/* Dosage & Half-Life */}
      <div className="card-brutal">
        <h3 className="section-heading mb-2">Dosage &amp; Pharmacology</h3>
        <div className="space-y-2 text-sm">
          <div>
            <span className="font-bold text-ink-faint">DOSAGE RANGE:</span>{" "}
            <span className="highlighter">{peptide.dosageRange}</span>
          </div>
          <div>
            <span className="font-bold text-ink-faint">HALF-LIFE:</span>{" "}
            {peptide.halfLife}
          </div>
          {peptide.molecularWeight && (
            <div>
              <span className="font-bold text-ink-faint">MOL. WEIGHT:</span>{" "}
              {peptide.molecularWeight} Da
            </div>
          )}
          {peptide.sequence && (
            <div>
              <span className="font-bold text-ink-faint">SEQUENCE:</span>
              <div className="mt-1 break-all font-mono text-xs text-ink-soft">
                {peptide.sequence}
              </div>
            </div>
          )}
        </div>
        <div className="mt-3 disclaimer-box text-[10px]">
          Dosage information is for research reference only. Not a
          recommendation.
        </div>
      </div>

      {/* Side Effects */}
      <div className="card-brutal">
        <h3 className="section-heading mb-2">Known Side Effects</h3>
        <ul className="space-y-1">
          {peptide.sideEffects.map((effect) => (
            <li key={effect} className="font-mono text-xs text-ink-soft">
              &#8226; {effect}
            </li>
          ))}
        </ul>
      </div>

      {/* Legal Status */}
      <div className="card-brutal">
        <h3 className="section-heading mb-2">Legal Status</h3>
        <div className="space-y-1">
          {Object.entries(peptide.legalStatus).map(([country, status]) => (
            <div key={country} className="flex gap-2 text-xs">
              <span className="font-bold text-ink">{country}:</span>
              <span className="text-ink-soft">{status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Related Peptides */}
      {relatedPeptides.length > 0 && (
        <div className="card-brutal lg:col-span-2">
          <h3 className="section-heading mb-2">Related Peptides</h3>
          <div className="flex flex-wrap gap-2">
            {relatedPeptides.map(
              (rp) =>
                rp && (
                  <Link
                    key={rp.slug}
                    href={`/peptide/${rp.slug}/`}
                    className="badge-brutal bg-paper hover:bg-accent-lime"
                  >
                    {rp.name}
                  </Link>
                )
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ResearchTab({ papers }: { papers: Paper[] }) {
  if (papers.length === 0) {
    return (
      <div className="card-brutal py-12 text-center font-mono text-ink-faint">
        No research papers indexed yet. Check back after the next data update.
      </div>
    );
  }
  return (
    <div className="space-y-4">
      {papers.map((paper) => (
        <PaperCard key={paper.id} paper={paper} />
      ))}
    </div>
  );
}

function ExperiencesTab({ experiences }: { experiences: Experience[] }) {
  if (experiences.length === 0) {
    return (
      <div className="card-brutal py-12 text-center font-mono text-ink-faint">
        No community experiences indexed yet. Check back after the next data
        update.
      </div>
    );
  }
  return (
    <div className="space-y-4">
      {experiences.map((exp) => (
        <ExperienceCard key={exp.id} experience={exp} />
      ))}
    </div>
  );
}

function TrendsTab({ peptide }: { peptide: Peptide }) {
  const trendData = generateTrendData(peptide);
  const sentimentData = [
    { name: "Positive", value: 62 },
    { name: "Negative", value: 15 },
    { name: "Neutral", value: 23 },
  ];
  const mentionData = generateMentionData(peptide);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="lg:col-span-2">
        <h3 className="section-heading mb-2">Mentions Over 30 Days</h3>
        <TrendLine data={trendData} />
      </div>
      <div>
        <h3 className="section-heading mb-2">Sentiment Breakdown</h3>
        <SentimentPie data={sentimentData} />
      </div>
      <div>
        <h3 className="section-heading mb-2">Source Breakdown</h3>
        <MentionBar data={mentionData} />
      </div>
      <div className="card-brutal lg:col-span-2">
        <h3 className="section-heading mb-2">Quick Stats</h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div>
            <div className="font-mono text-xl font-bold">
              {peptide.mentionCount7d}
            </div>
            <div className="font-mono text-xs text-ink-faint">
              mentions (7d)
            </div>
          </div>
          <div>
            <div className="font-mono text-xl font-bold">
              {peptide.mentionCount30d.toLocaleString()}
            </div>
            <div className="font-mono text-xs text-ink-faint">
              mentions (30d)
            </div>
          </div>
          <div>
            <div className="font-mono text-xl font-bold">
              {peptide.experienceCount}
            </div>
            <div className="font-mono text-xs text-ink-faint">experiences</div>
          </div>
          <div>
            <div className="font-mono text-xl font-bold">
              {peptide.paperCount}
            </div>
            <div className="font-mono text-xs text-ink-faint">papers</div>
          </div>
        </div>
      </div>
    </div>
  );
}
