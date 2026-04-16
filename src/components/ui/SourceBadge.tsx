import { SourcePlatform } from "@/lib/types";

export default function SourceBadge({ source }: { source: SourcePlatform }) {
  if (source === "reddit") {
    return (
      <span className="badge-brutal bg-reddit text-white">Reddit</span>
    );
  }
  return (
    <span className="badge-brutal bg-twitter text-white">𝕏</span>
  );
}
