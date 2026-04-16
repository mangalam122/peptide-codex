"use client";

import { useState } from "react";
import { Experience } from "@/lib/types";
import SourceBadge from "@/components/ui/SourceBadge";
import TrustBadge from "@/components/ui/TrustBadge";
import SentimentTag from "@/components/ui/SentimentTag";

function timeAgo(dateStr: string): string {
  const seconds = Math.floor(
    (Date.now() - new Date(dateStr).getTime()) / 1000
  );
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return `${Math.floor(seconds / 604800)}w ago`;
}

export default function ExperienceCard({
  experience,
}: {
  experience: Experience;
}) {
  const [expanded, setExpanded] = useState(false);
  const isLong = experience.content.length > 280;

  return (
    <article className="card-brutal flex flex-col gap-3">
      <div className="flex items-center gap-2 flex-wrap">
        <SourceBadge source={experience.source} />
        <TrustBadge tier={experience.trustTier} />
        <span className="font-mono text-xs text-ink-faint">
          @{experience.sourceUser}
        </span>
        <span className="ml-auto font-mono text-xs text-ink-faint">
          {timeAgo(experience.postedAt)}
        </span>
      </div>

      <div className="text-sm text-ink-soft">
        {isLong && !expanded ? (
          <>
            {experience.content.slice(0, 280)}...
            <button
              onClick={() => setExpanded(true)}
              className="ml-1 font-bold text-accent-blue underline"
            >
              more
            </button>
          </>
        ) : (
          experience.content
        )}
      </div>

      {(experience.dosageMentioned || experience.durationMentioned) && (
        <div className="flex gap-3 text-xs">
          {experience.dosageMentioned && (
            <span className="highlighter font-bold">
              DOSE: {experience.dosageMentioned}
            </span>
          )}
          {experience.durationMentioned && (
            <span className="highlighter font-bold">
              DURATION: {experience.durationMentioned}
            </span>
          )}
        </div>
      )}

      <div className="flex items-center justify-between border-t border-ink-faint/30 pt-2">
        <SentimentTag sentiment={experience.sentiment} />
        <div className="flex items-center gap-3 text-xs text-ink-faint">
          <span>
            {experience.source === "reddit" ? "↑" : "♥"}{" "}
            {experience.engagementScore.toLocaleString()}
          </span>
          {experience.sourceUrl && (
            <a
              href={experience.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-blue underline"
            >
              source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
