export default function AminoChainDiagram() {
  return (
    <svg viewBox="0 0 500 160" className="w-full max-w-lg" aria-label="Amino acids forming a peptide chain">
      {/* Amino acid circles */}
      {[
        { x: 60, label: "ALA", color: "#ceff00" },
        { x: 160, label: "GLY", color: "#ff3c00" },
        { x: 260, label: "PRO", color: "#2563eb" },
        { x: 360, label: "LYS", color: "#7c3aed" },
      ].map((aa, i) => (
        <g key={aa.label}>
          {/* Peptide bond line */}
          {i < 3 && (
            <line
              x1={aa.x + 30}
              y1={70}
              x2={aa.x + 70}
              y2={70}
              stroke="#1a1a1a"
              strokeWidth={3}
              strokeDasharray="6 4"
            />
          )}
          {/* Amino acid */}
          <rect
            x={aa.x - 30}
            y={40}
            width={60}
            height={60}
            fill={aa.color}
            stroke="#1a1a1a"
            strokeWidth={2}
            rx={0}
          />
          <text
            x={aa.x}
            y={76}
            textAnchor="middle"
            fontFamily="Courier New"
            fontSize={14}
            fontWeight={700}
            fill="#1a1a1a"
          >
            {aa.label}
          </text>
        </g>
      ))}
      {/* Labels */}
      <text x={60} y={125} textAnchor="middle" fontFamily="Courier New" fontSize={10} fill="#4a4a4a">
        amino acid
      </text>
      <text x={210} y={30} textAnchor="middle" fontFamily="Courier New" fontSize={10} fill="#8a8a7a">
        peptide bonds
      </text>
      <line x1={160} y1={33} x2={200} y2={45} stroke="#8a8a7a" strokeWidth={1} />
      {/* Bracket */}
      <text x={440} y={76} fontFamily="Courier New" fontSize={12} fontWeight={700} fill="#1a1a1a">
        {"}"}
      </text>
      <text x={455} y={68} fontFamily="Courier New" fontSize={10} fontWeight={700} fill="#ff3c00">
        PEPTIDE
      </text>
      <text x={455} y={82} fontFamily="Courier New" fontSize={10} fontWeight={700} fill="#ff3c00">
        CHAIN
      </text>
    </svg>
  );
}
