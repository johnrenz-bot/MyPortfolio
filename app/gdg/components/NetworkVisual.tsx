import styles from "../gdg.module.css";

/* ─────────────────────────────────────────────────────────────
   Animated developer-network visual — decorative.
   Two clusters ("Community" / "LEARNING") joined through shared
   learning; restrained CSS animation, reduced-motion safe.
   ───────────────────────────────────────────────────────────── */

const BLUE = "#4285f4";
const RED = "#ea4335";
const YELLOW = "#fbbc04";
const GREEN = "#34a853";

type NetNode = { x: number; y: number; r?: number; color?: string };

const NODES: NetNode[] = [
  { x: 150, y: 150, r: 3, color: BLUE }, // 0 community hub (rendered separately)
  { x: 80, y: 95, r: 4 },
  { x: 225, y: 92, r: 4, color: GREEN },
  { x: 95, y: 215, r: 4 },
  { x: 215, y: 225, r: 4, color: RED },
  { x: 145, y: 55, r: 3 },
  { x: 52, y: 160, r: 3, color: YELLOW },
  { x: 228, y: 160, r: 3, color: BLUE },
  { x: 415, y: 290, r: 3, color: YELLOW }, // 8 learning hub (rendered separately)
  { x: 350, y: 230, r: 4, color: BLUE },
  { x: 490, y: 225, r: 4 },
  { x: 350, y: 360, r: 4 },
  { x: 495, y: 355, r: 4, color: GREEN },
  { x: 430, y: 205, r: 3 },
  { x: 310, y: 300, r: 3, color: YELLOW },
  { x: 510, y: 295, r: 3, color: RED },
  { x: 285, y: 185, r: 3 }, // bridge
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [0, 6],
  [0, 7],
  [1, 5],
  [2, 5],
  [2, 7],
  [1, 6],
  [3, 6],
  [4, 7],
  [3, 4],
  [0, 16],
  [16, 8],
  [8, 9],
  [8, 10],
  [8, 11],
  [8, 12],
  [8, 13],
  [8, 14],
  [8, 15],
  [9, 13],
  [10, 13],
  [9, 14],
  [11, 14],
  [12, 15],
  [10, 15],
  [11, 12],
];

const FLOW_EDGES = new Set([0, 1, 2, 3, 4, 5, 6, 14, 15, 16, 17, 18, 19, 20, 21, 22]);

export default function NetworkVisual() {
  return (
    <svg
      viewBox="0 0 560 420"
      className={styles.networkSvg}
      aria-hidden="true"
      focusable="false"
    >
      {/* edges */}
      {EDGES.map(([a, b], i) => {
        const p1 = NODES[a];
        const p2 = NODES[b];
        const flow = FLOW_EDGES.has(i);
        return (
          <line
            key={`e-${a}-${b}`}
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            className={flow ? styles.networkEdgeFlow : styles.networkEdge}
            style={flow ? { animationDelay: `${(i % 7) * 0.45}s` } : undefined}
          />
        );
      })}

      {/* regular nodes */}
      {NODES.map((node, i) => {
        if (i === 0 || i === 8) return null;
        return (
          <circle
            key={`n-${i}`}
            cx={node.x}
            cy={node.y}
            r={node.r ?? 4}
            className={styles.networkNode}
            style={{
              animationDelay: `${(i % 9) * 0.4}s`,
              ...(node.color ? { fill: node.color } : {}),
            }}
          />
        );
      })}

      {/* community hub */}
      <g>
        <circle cx={150} cy={150} r={15} className={styles.hubRing} stroke={BLUE} />
        <circle cx={150} cy={150} r={7} fill={BLUE} className={styles.hubCore} />
        <text x={150} y={118} textAnchor="middle" className={styles.networkLabel} fill={BLUE}>
          COMMUNITY
        </text>
      </g>

      {/* learning hub */}
      <g>
        <circle cx={415} cy={290} r={15} className={styles.hubRing} stroke={YELLOW} />
        <circle cx={415} cy={290} r={7} fill={YELLOW} className={styles.hubCore} />
        <text x={415} y={325} textAnchor="middle" className={styles.networkLabel} fill={YELLOW}>
          LEARNING
        </text>
      </g>
    </svg>
  );
}

