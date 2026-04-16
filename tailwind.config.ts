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
        mono: ["Courier New", "Courier", "monospace"],
        display: ["Arial Black", "system-ui", "sans-serif"],
      },
      boxShadow: {
        brutal: "4px 4px 0px 0px var(--shadow-color)",
        "brutal-sm": "2px 2px 0px 0px var(--shadow-color)",
      },
      borderWidth: {
        brutal: "2px",
      },
    },
  },
  plugins: [],
};
export default config;
