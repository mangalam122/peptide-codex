interface TickerProps {
  items: string[];
}

/**
 * Horizontal scrolling banner, mono type, ink-on-cream with red separators.
 * Doubles its content so the `translateX(-50%)` animation loops seamlessly.
 * Pauses on hover (desktop) and fully freezes under prefers-reduced-motion.
 */
export default function Ticker({ items }: TickerProps) {
  if (!items.length) return null;
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden border-b-brutal border-ink bg-ink py-2.5">
      <div className="inline-block animate-ticker whitespace-nowrap hover:[animation-play-state:paused]">
        {doubled.map((name, i) => (
          <span
            key={i}
            className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper md:text-[11px]"
          >
            {name}
            <span className="mx-4 text-accent-red md:mx-6">&#10022;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
