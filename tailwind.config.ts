import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--bg-paper)",
        "paper-white": "var(--bg-white)",
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        "ink-faint": "var(--ink-faint)",
        "accent-red": "var(--accent-red)",
        "accent-lime": "var(--accent-lime)",
        "accent-blue": "var(--accent-blue)",
        "accent-purple": "var(--accent-purple)",
        positive: "var(--positive)",
        negative: "var(--negative)",
        reddit: "#ff4500",
        twitter: "var(--ink)",
        border: "var(--border-color)",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "'Space Mono'", "'Courier New'", "monospace"],
        display: ["var(--font-mono)", "'Space Mono'", "'Courier New'", "monospace"],
        body: ["var(--font-body)", "'DM Sans'", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "'Instrument Serif'", "Georgia", "serif"],
      },
      fontSize: {
        "display-xl": [
          "clamp(2.5rem, 6vw, 4.75rem)",
          { lineHeight: "0.95", letterSpacing: "-0.025em" },
        ],
        "display-lg": [
          "clamp(2rem, 4.5vw, 3.5rem)",
          { lineHeight: "1.0", letterSpacing: "-0.02em" },
        ],
        "display-md": [
          "clamp(1.5rem, 3vw, 2.25rem)",
          { lineHeight: "1.05", letterSpacing: "-0.015em" },
        ],
        eyebrow: [
          "0.6875rem",
          { lineHeight: "1", letterSpacing: "0.2em" },
        ],
        micro: [
          "0.625rem",
          { lineHeight: "1", letterSpacing: "0.15em" },
        ],
      },
      spacing: {
        section: "clamp(3rem, 6vw, 5rem)",
        gutter: "clamp(1.25rem, 3vw, 2.5rem)",
      },
      borderWidth: {
        brutal: "2px",
        "brutal-sm": "1px",
      },
      boxShadow: {
        brutal: "4px 4px 0px 0px var(--shadow-color)",
        "brutal-sm": "2px 2px 0px 0px var(--shadow-color)",
        "brutal-lg": "6px 6px 0px 0px var(--shadow-color)",
      },
      animation: {
        ticker: "ticker 40s linear infinite",
        "grow-bar": "growBar 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards",
        "fade-up": "fadeUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards",
      },
      keyframes: {
        ticker: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        growBar: {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
