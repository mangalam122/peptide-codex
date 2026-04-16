export default function EvidencePyramid() {
  const levels = [
    { label: "META-ANALYSIS", color: "#ff3c00", y: 10, w: 80 },
    { label: "HUMAN TRIALS", color: "#2563eb", y: 50, w: 140 },
    { label: "ANIMAL STUDIES", color: "#7c3aed", y: 90, w: 200 },
    { label: "IN VITRO (LAB)", color: "#1a1a1a", y: 130, w: 260 },
  ];

  return (
    <svg viewBox="0 0 360 200" className="w-full max-w-md" aria-label="Evidence level pyramid">
      {levels.map((level) => (
        <g key={level.label}>
          <rect
            x={(360 - level.w) / 2}
            y={level.y}
            width={level.w}
            height={35}
            fill={level.color}
            stroke="#1a1a1a"
            strokeWidth={2}
          />
          <text
            x={180}
            y={level.y + 22}
            textAnchor="middle"
            fontFamily="Courier New"
            fontSize={level.w < 100 ? 8 : 10}
            fontWeight={700}
            fill="white"
          >
            {level.label}
          </text>
        </g>
      ))}
      {/* Arrows */}
      <text x={310} y={30} fontFamily="Courier New" fontSize={9} fill="#16a34a" fontWeight={700}>
        STRONGEST
      </text>
      <text x={310} y={155} fontFamily="Courier New" fontSize={9} fill="#dc2626" fontWeight={700}>
        WEAKEST
      </text>
      <line x1={325} y1={35} x2={325} y2={145} stroke="#8a8a7a" strokeWidth={1} />
      <polygon points="325,35 322,42 328,42" fill="#16a34a" />
      <polygon points="325,155 322,148 328,148" fill="#dc2626" />

      <text x={180} y={185} textAnchor="middle" fontFamily="Courier New" fontSize={9} fill="#8a8a7a">
        Higher = more reliable evidence
      </text>
    </svg>
  );
}
