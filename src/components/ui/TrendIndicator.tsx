export default function TrendIndicator({ value }: { value: number }) {
  const isUp = value > 0;
  const isDown = value < 0;
  return (
    <span
      className={`font-mono text-sm font-bold ${
        isUp ? "text-positive" : isDown ? "text-negative" : "text-ink-faint"
      }`}
    >
      {isUp ? "↑" : isDown ? "↓" : "–"}
      {Math.abs(value)}%
    </span>
  );
}
