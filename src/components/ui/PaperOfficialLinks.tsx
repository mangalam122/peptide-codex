import { ArrowUpRight } from "lucide-react";
import type { Paper } from "@/lib/types";
import { getOfficialLinks } from "@/lib/paperLinks";
import { cn } from "@/lib/utils";

export default function PaperOfficialLinks({ paper }: { paper: Paper }) {
  const links = getOfficialLinks(paper);
  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {links.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${link.label} for ${paper.title}`}
          className={cn(
            "group inline-flex min-h-[28px] items-center gap-1 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors md:text-[10px]",
            link.primary
              ? "border-ink bg-ink text-paper hover:border-accent-red hover:bg-accent-red"
              : "border-ink/20 text-ink-soft hover:border-ink hover:text-ink"
          )}
        >
          {link.label}
          <ArrowUpRight
            className="h-2.5 w-2.5 transition-transform group-hover:-translate-y-[1px] group-hover:translate-x-[1px]"
            strokeWidth={2.5}
          />
        </a>
      ))}
    </div>
  );
}
