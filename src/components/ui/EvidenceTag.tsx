import { EvidenceLevel } from "@/lib/types";

const evidenceStyles: Record<EvidenceLevel, string> = {
  "fda-approved": "bg-positive text-white",
  "human-trial": "bg-accent-blue text-white",
  "animal-study": "bg-accent-purple text-white",
  "in-vitro": "bg-ink text-white",
  "meta-analysis": "bg-accent-red text-white",
};

const evidenceLabels: Record<EvidenceLevel, string> = {
  "fda-approved": "FDA Approved",
  "human-trial": "Human Trial",
  "animal-study": "Animal Study",
  "in-vitro": "In Vitro",
  "meta-analysis": "Meta-Analysis",
};

export default function EvidenceTag({ level }: { level: EvidenceLevel }) {
  return (
    <span className={`badge-brutal ${evidenceStyles[level]}`}>
      {evidenceLabels[level]}
    </span>
  );
}
