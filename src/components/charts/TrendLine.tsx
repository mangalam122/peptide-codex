"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DataPoint {
  date: string;
  mentions: number;
}

export default function TrendLine({ data }: { data: DataPoint[] }) {
  return (
    <div className="border-brutal border-ink bg-paper-white p-4">
      <div className="window-chrome mb-4 -mx-4 -mt-4">
        <div className="window-dot bg-accent-red" />
        <div className="window-dot bg-yellow-400" />
        <div className="window-dot bg-positive" />
        <span className="ml-2 font-mono text-xs text-ink-faint">
          mentions_over_time.chart
        </span>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data}>
          <XAxis
            dataKey="date"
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
          <Line
            type="monotone"
            dataKey="mentions"
            stroke="#ff3c00"
            strokeWidth={2}
            dot={{ fill: "#1a1a1a", r: 3, strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
