interface EvidenceBarProps {
  label: string;
  descriptor: string;
  percent: number;
  delay?: number;
}

/**
 * Horizontal progress-style bar showing research strength on a 0-100 scale.
 * Fills in via the grow-bar keyframe animation; respects prefers-reduced-motion.
 */
export default function EvidenceBar({
  label,
  descriptor,
  percent,
  delay = 0,
}: EvidenceBarProps) {
  const safe = Math.min(100, Math.max(0, percent));
  return (
    <div className="mb-3">
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
          {label}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink">
          {descriptor}
        </span>
      </div>
      <div
        className="h-[6px] w-full"
        style={{
          background: "color-mix(in srgb, var(--ink) 12%, transparent)",
        }}
      >
        <div
          className="h-full origin-left animate-grow-bar bg-accent-red"
          style={{
            width: `${safe}%`,
            animationDelay: `${delay}ms`,
            transform: "scaleX(0)",
          }}
        />
      </div>
    </div>
  );
}
