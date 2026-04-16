import { Sentiment } from "@/lib/types";

const sentimentConfig: Record<Sentiment, { label: string; className: string }> = {
  positive: { label: "+POSITIVE", className: "text-positive" },
  negative: { label: "-NEGATIVE", className: "text-negative" },
  neutral: { label: "~NEUTRAL", className: "text-ink-faint" },
};

export default function SentimentTag({ sentiment }: { sentiment: Sentiment }) {
  const config = sentimentConfig[sentiment];
  return (
    <span className={`font-mono text-xs font-bold ${config.className}`}>
      {config.label}
    </span>
  );
}
