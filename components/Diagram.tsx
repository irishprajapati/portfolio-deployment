type Variant = 'risk' | 'chat' | 'pm';

type Node = { x: number; label: string; sub: string; accent: 'cyan' | 'amber' | 'line' };

const WIDTH = 660;
const HEIGHT = 190;
const BOX_W = 138;
const BOX_H = 64;
const BOX_Y = 58;

const ACCENT = { cyan: '#6EE7F9', amber: '#FFB454', line: '#4B5B80' } as const;

const GRAPHS: Record<Variant, { nodes: Node[]; arrows: [number, number][] }> = {
  risk: {
    nodes: [
      { x: 0, label: 'Order history', sub: 'orders + shipments', accent: 'cyan' },
      { x: 1, label: 'Scoring', sub: 'slip probability', accent: 'amber' },
      { x: 2, label: 'HTTP endpoint', sub: 'GET /risk/{order}', accent: 'cyan' },
      { x: 3, label: 'Ops view', sub: 'reads the score', accent: 'line' },
    ],
    arrows: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
  chat: {
    nodes: [
      { x: 0, label: 'Client', sub: 'socket + history', accent: 'line' },
      { x: 1, label: 'Gateway', sub: 'Spring Boot', accent: 'amber' },
      { x: 2, label: 'Message service', sub: 'ordering + rules', accent: 'cyan' },
      { x: 3, label: 'PostgreSQL', sub: 'conversations, messages', accent: 'cyan' },
    ],
    arrows: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
  pm: {
    nodes: [
      { x: 0, label: 'Request + JWT', sub: 'FastAPI', accent: 'line' },
      { x: 1, label: 'Auth / tenant', sub: 'RBAC per role', accent: 'amber' },
      { x: 2, label: 'Service layer', sub: 'tenant-scoped queries', accent: 'cyan' },
      { x: 3, label: 'PostgreSQL', sub: 'indexed, constrained', accent: 'cyan' },
    ],
    arrows: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
};

const GAP = (WIDTH - BOX_W - 40) / 3;

export function Diagram({ variant, alt }: { variant: Variant; alt: string }) {
  const graph = GRAPHS[variant];
  const markerId = `arrow-${variant}`;

  const xFor = (index: number) => 20 + index * GAP;

  return (
    <figure className="mt-8">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-auto w-full"
        role="img"
        aria-label={alt}
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#4B5B80" />
          </marker>
        </defs>

        {graph.arrows.map(([from, to]) => {
          const startX = xFor(from) + BOX_W;
          const endX = xFor(to) - 6;
          const y = BOX_Y + BOX_H / 2;
          return (
            <g key={`${from}-${to}`}>
              <line
                x1={startX}
                y1={y}
                x2={endX}
                y2={y}
                stroke="#3A4A6E"
                strokeWidth={1}
                markerEnd={`url(#${markerId})`}
              />
              <circle cx={startX} cy={y} r={2} fill="#3A4A6E" />
            </g>
          );
        })}

        {graph.nodes.map((node) => (
          <g key={node.label}>
            <rect
              x={xFor(node.x)}
              y={BOX_Y}
              width={BOX_W}
              height={BOX_H}
              rx={6}
              fill="#0F1830"
              stroke={ACCENT[node.accent]}
              strokeOpacity={node.accent === 'line' ? 0.55 : 0.8}
            />
            <rect
              x={xFor(node.x)}
              y={BOX_Y}
              width={3}
              height={BOX_H}
              fill={ACCENT[node.accent]}
              fillOpacity={node.accent === 'line' ? 0.4 : 1}
            />
            <text
              x={xFor(node.x) + 14}
              y={BOX_Y + 27}
              fill="#E7EDFA"
              fontSize={12.5}
              fontFamily="var(--font-mono), ui-monospace, monospace"
            >
              {node.label}
            </text>
            <text
              x={xFor(node.x) + 14}
              y={BOX_Y + 46}
              fill="#93A1BF"
              fontSize={10.5}
              fontFamily="var(--font-mono), ui-monospace, monospace"
            >
              {node.sub}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
