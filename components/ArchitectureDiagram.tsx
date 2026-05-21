export default function ArchitectureDiagram() {
  const nodes = [
    { x: 30,  y: 60,  w: 90,  h: 36, label: "Request",  sub: "POST /ask",    color: "var(--info)" },
    { x: 145, y: 60,  w: 100, h: 36, label: "auth",     sub: "JWT verify",   color: "var(--violet)" },
    { x: 270, y: 16,  w: 100, h: 36, label: "embed",    sub: "vec(1536)",    color: "var(--accent)" },
    { x: 270, y: 60,  w: 100, h: 36, label: "retrieve", sub: "top-k=8",      color: "var(--accent)" },
    { x: 270, y: 104, w: 100, h: 36, label: "rerank",   sub: "cohere",       color: "var(--accent)" },
    { x: 395, y: 60,  w: 100, h: 36, label: "llm.call", sub: "claude-h4.5",  color: "var(--violet)" },
    { x: 520, y: 60,  w: 100, h: 36, label: "respond",  sub: "200 OK",       color: "var(--info)" },
  ];
  const edges: [number, number][] = [
    [0,1],[1,2],[1,3],[1,4],[2,5],[3,5],[4,5],[5,6],
  ];
  return (
    <svg viewBox="0 0 650 200" style={{ width: "100%", marginTop: 16, height: 240 }}>
      <defs>
        <marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 Z" fill="var(--fg-faint)" />
        </marker>
      </defs>
      {edges.map(([a, b], i) => {
        const A = nodes[a];
        const B = nodes[b];
        const x1 = A.x + A.w;
        const y1 = A.y + A.h / 2;
        const x2 = B.x;
        const y2 = B.y + B.h / 2;
        const mx = (x1 + x2) / 2;
        return (
          <path
            key={i}
            d={`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`}
            stroke="var(--line-3)"
            strokeWidth="1"
            fill="none"
            markerEnd="url(#arch-arrow)"
          />
        );
      })}
      {nodes.map((n, i) => (
        <g key={i}>
          <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="6" fill="var(--bg-2)" stroke={n.color} strokeOpacity="0.5" />
          <text x={n.x + 10} y={n.y + 15} fontFamily="var(--font-mono)" fontSize="11" fill="var(--fg)">{n.label}</text>
          <text x={n.x + 10} y={n.y + 28} fontFamily="var(--font-mono)" fontSize="9" fill="var(--fg-mute)">{n.sub}</text>
          <circle cx={n.x + n.w - 10} cy={n.y + 8} r="2" fill={n.color}>
            <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
      <text x="395" y="180" fontFamily="var(--font-mono)" fontSize="10" fill="var(--fg-faint)" textAnchor="middle">
        ── p50: 184ms · p99: 412ms · 99.97% success ──
      </text>
    </svg>
  );
}
