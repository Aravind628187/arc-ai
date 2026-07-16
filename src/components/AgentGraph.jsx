import { motion } from "framer-motion";

const NODES = [
  { id: "intake", label: "Intake", x: 60, y: 200, kind: "in" },
  { id: "planner", label: "Planner", x: 260, y: 100, kind: "core" },
  { id: "coder", label: "Coder", x: 460, y: 40, kind: "agent" },
  { id: "tester", label: "Tester", x: 460, y: 180, kind: "agent" },
  { id: "reviewer", label: "Reviewer", x: 460, y: 320, kind: "agent" },
  { id: "ship", label: "Ship", x: 660, y: 180, kind: "out" },
];

const EDGES = [
  ["intake", "planner"],
  ["planner", "coder"],
  ["planner", "tester"],
  ["planner", "reviewer"],
  ["coder", "ship"],
  ["tester", "ship"],
  ["reviewer", "ship"],
];

const styleFor = {
  in: { fill: "url(#gAccent)", r: 8 },
  core: { fill: "url(#gAccent)", r: 10 },
  agent: { fill: "#151922", r: 9, stroke: true },
  out: { fill: "url(#gSignal)", r: 9 },
};

function edgePath(a, b) {
  const midX = (a.x + b.x) / 2;
  return `M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`;
}

export default function AgentGraph() {
  const findNode = (id) => NODES.find((n) => n.id === id);

  return (
    <section className="relative py-24 md:py-32 border-t border-border-soft overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="font-mono text-xs tracking-[0.2em] text-accent mb-4">// ORCHESTRATION</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
            One request, <span className="italic text-gradient">a team of agents</span>
          </h2>
          <p className="mt-4 text-text-muted max-w-xl mx-auto">
            ARC's planner breaks work into steps and routes each to a specialised agent —
            watch the request flow through the pipeline in real time.
          </p>
        </div>

        <div className="relative rounded-2xl border border-border-soft bg-bg-soft p-4 overflow-x-auto">
          <svg viewBox="0 0 720 380" className="w-full min-w-[640px] h-auto">
            <defs>
              <linearGradient id="gAccent" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4c7cff" />
                <stop offset="100%" stopColor="#8b6bff" />
              </linearGradient>
              <linearGradient id="gSignal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3ecf8e" />
                <stop offset="100%" stopColor="#2fb478" />
              </linearGradient>
            </defs>

            {EDGES.map(([fromId, toId], i) => {
              const a = findNode(fromId);
              const b = findNode(toId);
              const d = edgePath(a, b);
              return (
                <g key={i}>
                  <path d={d} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="#4c7cff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="10 220"
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -230 }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: "linear",
                      delay: i * 0.3,
                    }}
                  />
                </g>
              );
            })}

            {NODES.map((n) => {
              const s = styleFor[n.kind];
              return (
                <g key={n.id}>
                  <motion.circle
                    cx={n.x}
                    cy={n.y}
                    r={s.r + 10}
                    fill={n.kind === "agent" ? "rgba(140,110,255,0.08)" : "rgba(76,124,255,0.12)"}
                    initial={{ scale: 0.8, opacity: 0.4 }}
                    animate={{ scale: [0.8, 1.15, 0.8], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: n.x / 300 }}
                  />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={s.r}
                    fill={s.fill}
                    stroke={s.stroke ? "rgba(255,255,255,0.25)" : "none"}
                    strokeWidth={s.stroke ? 1.5 : 0}
                  />
                  <text
                    x={n.x}
                    y={n.y + s.r + 20}
                    textAnchor="middle"
                    className="fill-text-muted"
                    style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "12px" }}
                  >
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
