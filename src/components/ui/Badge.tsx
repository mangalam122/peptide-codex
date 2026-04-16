import { PeptideCategory } from "@/lib/types";

const categoryColors: Record<PeptideCategory, string> = {
  regenerative: "bg-positive text-white",
  "growth-hormone": "bg-accent-blue text-white",
  nootropic: "bg-accent-purple text-white",
  melanocortin: "bg-accent-red text-white",
  "GLP-1": "bg-accent-lime text-ink",
  immune: "bg-yellow-400 text-ink",
  longevity: "bg-pink-500 text-white",
  metabolic: "bg-orange-500 text-white",
  antimicrobial: "bg-teal-600 text-white",
};

export default function Badge({ category }: { category: PeptideCategory }) {
  return (
    <span
      className={`badge-brutal -rotate-2 ${categoryColors[category] || "bg-ink text-white"}`}
    >
      {category}
    </span>
  );
}
