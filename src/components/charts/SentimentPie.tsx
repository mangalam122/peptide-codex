"use client";

import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from "recharts";

interface SentimentData {
  name: string;
  value: number;
}

const COLORS: Record<string, string> = {
  Positive: "#16a34a",
  Negative: "#dc2626",
  Neutral: "#8a8a7a",
};

export default function SentimentPie({ data }: { data: SentimentData[] }) {
  return (
    <div className="border-brutal border-ink bg-paper-white p-4">
      <div className="window-chrome mb-4 -mx-4 -mt-4">
        <div className="window-dot bg-accent-red" />
        <div className="window-dot bg-yellow-400" />
        <div className="window-dot bg-positive" />
        <span className="ml-2 font-mono text-xs text-ink-faint">
          sentiment_breakdown.chart
        </span>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            dataKey="value"
            stroke="#1a1a1a"
            strokeWidth={2}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={COLORS[entry.name] || "#8a8a7a"} />
            ))}
          </Pie>
          <Legend
            wrapperStyle={{
              fontFamily: "Courier New",
              fontSize: 11,
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
