"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface MentionData {
  name: string;
  reddit: number;
  twitter: number;
  pubmed: number;
}

export default function MentionBar({ data }: { data: MentionData[] }) {
  return (
    <div className="border-brutal border-ink bg-paper-white p-4">
      <div className="window-chrome mb-4 -mx-4 -mt-4">
        <div className="window-dot bg-accent-red" />
        <div className="window-dot bg-yellow-400" />
        <div className="window-dot bg-positive" />
        <span className="ml-2 font-mono text-xs text-ink-faint">
          source_breakdown.chart
        </span>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data}>
          <XAxis
            dataKey="name"
            tick={{ fontSize: 10, fontFamily: "Courier New" }}
            stroke="#8a8a7a"
          />
          <YAxis
            tick={{ fontSize: 10, fontFamily: "Courier New" }}
            stroke="#8a8a7a"
          />
          <Tooltip
            contentStyle={{
              fontFamily: "Courier New",
              fontSize: 12,
              border: "2px solid #1a1a1a",
              borderRadius: 0,
              background: "#faf8f2",
            }}
          />
          <Legend
            wrapperStyle={{ fontFamily: "Courier New", fontSize: 11 }}
          />
          <Bar dataKey="reddit" fill="#ff4500" stroke="#1a1a1a" strokeWidth={1} />
          <Bar dataKey="twitter" fill="#1a1a1a" />
          <Bar dataKey="pubmed" fill="#2563eb" stroke="#1a1a1a" strokeWidth={1} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
