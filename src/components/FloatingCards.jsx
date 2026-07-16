import { useEffect, useRef, useState } from "react";
import { motion, useDragControls } from "framer-motion";

function Card({ children, className = "", initial, containerRef, dragDisabled }) {
  const controls = useDragControls();
  return (
    <motion.div
      drag={!dragDisabled}
      dragMomentum={false}
      dragElastic={0.12}
      dragConstraints={containerRef}
      whileDrag={{ scale: 1.04, cursor: "grabbing", zIndex: 40 }}
      whileHover={{ scale: 1.015 }}
      initial={{ opacity: 0, y: 18, ...initial }}
      whileInView={{ opacity: 1, y: 0, x: initial?.x ?? 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute cursor-grab active:cursor-grabbing rounded-xl border border-border bg-surface/90 backdrop-blur-sm shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)] select-none ${className}`}
      style={{ touchAction: "none" }}
    >
      {children}
    </motion.div>
  );
}

function WindowDots() {
  return (
    <div className="flex items-center gap-1.5 px-3 pt-2.5">
      <span className="w-2 h-2 rounded-full bg-white/15" />
      <span className="w-2 h-2 rounded-full bg-white/15" />
      <span className="w-2 h-2 rounded-full bg-white/15" />
    </div>
  );
}

function ComputeCard() {
  return (
    <div className="w-56">
      <WindowDots />
      <div className="p-3.5 pt-2">
        <p className="font-mono text-[10px] tracking-wider text-text-muted mb-2">COMPUTE</p>
        <div className="flex justify-between text-[11px] text-text-muted mb-1.5">
          <span>Used: 1,400 credits</span>
          <span>/ 5,000</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
          <div className="h-full w-[28%] bg-gradient-to-r from-accent to-accent-2 rounded-full" />
        </div>
        <button className="mt-3 text-[11px] px-2.5 py-1 rounded-md border border-border text-text-muted hover:text-text hover:bg-white/5 transition-colors">
          Details
        </button>
      </div>
    </div>
  );
}

function LeaderboardCard() {
  const rows = [
    { name: "ARC-Core", score: 96.4 },
    { name: "Claude", score: 94.2 },
    { name: "GPT", score: 90.1 },
    { name: "Gemini", score: 89.7 },
  ];
  return (
    <div className="w-60">
      <WindowDots />
      <div className="p-3.5 pt-2">
        <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-text-muted mb-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-signal" /> BENCHMARK
        </p>
        <div className="space-y-1.5">
          {rows.map((r, i) => (
            <div key={r.name} className="flex items-center justify-between text-[12px]">
              <span className="flex items-center gap-2 text-text-muted">
                <span className="text-text-dim w-3">{i + 1}</span>
                <span className={i === 0 ? "text-text font-medium" : "text-text-muted"}>{r.name}</span>
              </span>
              <span className={i === 0 ? "text-signal font-medium" : "text-text-dim"}>{r.score}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AgentTaskCard() {
  const bars = [4, 9, 6, 13, 8, 15, 7, 11, 5, 9, 12, 6];
  return (
    <div className="w-64">
      <WindowDots />
      <div className="p-3.5 pt-2">
        <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-text-muted mb-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" /> NOW RUNNING
        </p>
        <div className="flex items-center gap-3">
          <button className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-white" fill="currentColor">
              <path d="M4 2.5v11l10-5.5z" />
            </svg>
          </button>
          <div className="min-w-0">
            <p className="text-[12.5px] text-text font-medium truncate">Refactor payments module</p>
            <p className="text-[11px] text-text-dim truncate">agent · 3m 42s</p>
          </div>
        </div>
        <div className="mt-3 flex items-end gap-[3px] h-6">
          {bars.map((b, i) => (
            <span
              key={i}
              className="w-[3px] rounded-full bg-accent/70"
              style={{ height: `${b * 1.4}px`, opacity: 0.4 + (i % 3) * 0.2 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function LabelChip({ text }) {
  return (
    <div className="px-4 py-3 w-40">
      <p className="text-[13px] font-medium text-text leading-snug">{text}</p>
    </div>
  );
}

function StatusPanel() {
  const [left, setLeft] = useState({ running: 42, queued: 5002 });
  const [right, setRight] = useState({ running: 657, queued: 893 });

  useEffect(() => {
    const id = setInterval(() => {
      setLeft((v) => ({
        running: Math.max(0, v.running + Math.round((Math.random() - 0.4) * 4)),
        queued: Math.max(0, v.queued + Math.round((Math.random() - 0.5) * 20)),
      }));
      setRight((v) => ({
        running: Math.max(0, v.running + Math.round((Math.random() - 0.4) * 8)),
        queued: Math.max(0, v.queued + Math.round((Math.random() - 0.5) * 16)),
      }));
    }, 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="absolute bottom-5 right-5 w-72 rounded-xl border border-border bg-surface/95 backdrop-blur-sm shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)] overflow-hidden">
      <div className="bg-gradient-to-r from-accent to-accent-2 px-3.5 py-2">
        <p className="font-mono text-[10px] tracking-wider text-white">SYSTEM STATUS</p>
      </div>
      <div className="grid grid-cols-2 divide-x divide-border">
        <div className="p-3.5">
          <p className="text-[10px] font-mono text-text-dim mb-2 border-b border-border pb-1.5">RETRIEVAL</p>
          <p className="text-[11px] text-text-muted">Running <span className="float-right text-text font-mono">{left.running}</span></p>
          <p className="text-[11px] text-text-muted">Queued <span className="float-right text-text font-mono">{left.queued}</span></p>
        </div>
        <div className="p-3.5">
          <p className="text-[10px] font-mono text-text-dim mb-2 border-b border-border pb-1.5">REASONING</p>
          <p className="text-[11px] text-text-muted">Running <span className="float-right text-text font-mono">{right.running}</span></p>
          <p className="text-[11px] text-text-muted">Queued <span className="float-right text-text font-mono">{right.queued}</span></p>
        </div>
      </div>
    </div>
  );
}

export default function FloatingCards() {
  const containerRef = useRef(null);
  const [dragged, setDragged] = useState(false);

  return (
    <section id="platform" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 mb-10 text-center">
        <p className="font-mono text-xs tracking-[0.2em] text-accent mb-4">// LIVE WORKSPACE</p>
        <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
          Everything ARC is doing, <span className="italic text-gradient">at a glance</span>
        </h2>
        <p className="mt-4 text-text-muted max-w-xl mx-auto">
          Drag the panels around. This is a live-feeling snapshot of what runs inside your workspace
          every day — nothing here is decorative, it's the actual surface area of the product.
        </p>
      </div>

      <div
        ref={containerRef}
        onPointerDownCapture={() => setDragged(true)}
        className="relative mx-6 md:mx-auto max-w-6xl h-[560px] rounded-2xl border border-border-soft bg-bg-soft overflow-hidden dot-grid"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,rgba(76,124,255,0.08),transparent_70%)]" />

        <Card containerRef={containerRef} initial={{ x: -40 }} className="top-[8%] left-[6%] z-10">
          <ComputeCard />
        </Card>

        <Card containerRef={containerRef} initial={{ x: 40 }} className="top-[14%] left-[36%] z-20">
          <AgentTaskCard />
        </Card>

        <Card containerRef={containerRef} initial={{ x: 40 }} className="bottom-[30%] left-[8%] z-10">
          <LeaderboardCard />
        </Card>

        <Card containerRef={containerRef} initial={{ x: -20 }} className="top-[10%] right-[6%] z-10 bg-gradient-to-br from-accent/25 to-accent-2/25">
          <LabelChip text="Backlog Reasons" />
        </Card>

        <Card containerRef={containerRef} initial={{ x: -20 }} className="bottom-[26%] right-[10%] z-10 bg-gradient-to-br from-accent-2/25 to-accent/25">
          <LabelChip text="3AM Ideas" />
        </Card>

        <StatusPanel />

        <motion.div
          animate={{ opacity: dragged ? 0 : 1 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-text-dim"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <path d="M9 11.5V6a1.5 1.5 0 013 0v5M12 6a1.5 1.5 0 013 0v6M15 8.5a1.5 1.5 0 013 0V13c0 4-2 7-6 7s-5-2-6.5-4.5L4 12.8c-.6-1-.3-1.9.5-2.3.7-.4 1.6-.1 2.1.6L8 12.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-mono text-[10px] tracking-widest">DRAG</span>
        </motion.div>
      </div>
    </section>
  );
}
