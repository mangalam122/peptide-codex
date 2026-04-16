export default function ReceptorBinding() {
  return (
    <svg viewBox="0 0 400 200" className="w-full max-w-md" aria-label="Lock-and-key receptor binding diagram">
      {/* Cell membrane */}
      <rect x={0} y={120} width={400} height={80} fill="#f0ede4" stroke="#1a1a1a" strokeWidth={2} />
      <text x={200} y={165} textAnchor="middle" fontFamily="Courier New" fontSize={12} fontWeight={700} fill="#8a8a7a">
        CELL MEMBRANE
      </text>

      {/* Receptor (lock) */}
      <path
        d="M 180 120 L 180 80 C 180 60, 220 60, 220 80 L 220 120"
        fill="#faf8f2"
        stroke="#1a1a1a"
        strokeWidth={2}
      />
      {/* Receptor notch */}
      <path
        d="M 190 80 L 190 65 C 190 55, 210 55, 210 65 L 210 80"
        fill="#f0ede4"
        stroke="#1a1a1a"
        strokeWidth={2}
      />
      <text x={200} y={110} textAnchor="middle" fontFamily="Courier New" fontSize={9} fontWeight={700} fill="#4a4a4a">
        RECEPTOR
      </text>

      {/* Peptide (key) - approaching */}
      <rect x={185} y={10} width={30} height={30} fill="#ceff00" stroke="#1a1a1a" strokeWidth={2} rx={0} transform="rotate(-2, 200, 25)" />
      <rect x={195} y={40} width={10} height={20} fill="#ceff00" stroke="#1a1a1a" strokeWidth={2} />
      <text x={200} y={30} textAnchor="middle" fontFamily="Courier New" fontSize={8} fontWeight={700} fill="#1a1a1a">
        PEP
      </text>

      {/* Arrow */}
      <line x1={200} y1={38} x2={200} y2={55} stroke="#ff3c00" strokeWidth={2} markerEnd="url(#arrowhead)" />
      <defs>
        <marker id="arrowhead" markerWidth={6} markerHeight={4} refX={0} refY={2} orient="auto">
          <polygon points="0 0, 6 2, 0 4" fill="#ff3c00" />
        </marker>
      </defs>

      {/* Labels */}
      <text x={280} y={30} fontFamily="Courier New" fontSize={10} fontWeight={700} fill="#1a1a1a">
        PEPTIDE
      </text>
      <text x={280} y={42} fontFamily="Courier New" fontSize={10} fill="#4a4a4a">
        (the key)
      </text>
      <line x1={270} y1={25} x2={225} y2={25} stroke="#8a8a7a" strokeWidth={1} strokeDasharray="3 2" />

      <text x={60} y={90} fontFamily="Courier New" fontSize={10} fontWeight={700} fill="#1a1a1a">
        RECEPTOR
      </text>
      <text x={60} y={102} fontFamily="Courier New" fontSize={10} fill="#4a4a4a">
        (the lock)
      </text>
      <line x1={120} y1={95} x2={178} y2={95} stroke="#8a8a7a" strokeWidth={1} strokeDasharray="3 2" />

      {/* Signal inside cell */}
      <text x={300} y={145} fontFamily="Courier New" fontSize={9} fill="#ff3c00" fontWeight={700}>
        &#8594; SIGNAL
      </text>
    </svg>
  );
}
