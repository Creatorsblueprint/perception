export function NetworkSignalGraphic({ className = "" }: { className?: string }) {
  const nodes = [
    { cx: 68, cy: 130 },
    { cx: 145, cy: 70 },
    { cx: 230, cy: 112 },
    { cx: 315, cy: 56 },
    { cx: 392, cy: 136 },
    { cx: 184, cy: 186 },
    { cx: 288, cy: 176 },
  ];

  const links = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [1, 5],
    [2, 5],
    [2, 6],
    [3, 6],
    [5, 6],
    [4, 6],
  ];

  return (
    <div
      className={`border border-charcoal bg-midnight/60 p-6 ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-silver">
          Global Creator Distribution
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel">
          Illustrative Network Map
        </span>
      </div>
      <svg viewBox="0 0 460 230" fill="none" className="w-full h-auto">
        <circle cx="230" cy="115" r="102" stroke="#2E3D4E" strokeWidth="1" strokeDasharray="3 6" />
        <circle cx="230" cy="115" r="64" stroke="#193049" strokeWidth="1" />
        {links.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a].cx}
            y1={nodes[a].cy}
            x2={nodes[b].cx}
            y2={nodes[b].cy}
            stroke="#2E3D4E"
            strokeWidth="1"
          />
        ))}
        {nodes.map((node, i) => (
          <g key={i}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={i === 2 ? 6 : 4}
              fill={i === 2 ? "#F0F2F6" : "#94A0B0"}
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r={i === 2 ? 14 : 9}
              stroke="#94A0B0"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
