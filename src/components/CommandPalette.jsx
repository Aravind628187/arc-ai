import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const QUERIES = [
  {
    q: "deploy staging",
    results: [
      { icon: "▲", label: "Deploy payments-service to staging", meta: "vercel" },
      { icon: "▲", label: "Deploy web-app to staging", meta: "vercel" },
      { icon: "◆", label: "View staging environment vars", meta: "config" },
    ],
  },
  {
    q: "explain refund",
    results: [
      { icon: "◆", label: "Explain refund_test.go:88", meta: "trace" },
      { icon: "◆", label: "Explain ledger.go write lock", meta: "trace" },
      { icon: "●", label: "Summarize refund flow for new hires", meta: "docs" },
    ],
  },
  {
    q: "find flaky tests",
    results: [
      { icon: "●", label: "refund_test.go — 3 failures / 30d", meta: "tests" },
      { icon: "●", label: "webhook_test.go — 1 failure / 30d", meta: "tests" },
      { icon: "◆", label: "Open flaky test dashboard", meta: "insights" },
    ],
  },
];

const TYPE_SPEED = 55;
const HOLD = 1400;
const CLEAR_PAUSE = 500;

export default function CommandPalette() {
  const [qIndex, setQIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const current = QUERIES[qIndex].q;

    async function run() {
      setShowResults(false);
      setTyped("");
      for (let i = 1; i <= current.length; i++) {
        if (cancelled) return;
        await new Promise((r) => setTimeout(r, TYPE_SPEED));
        setTyped(current.slice(0, i));
      }
      setShowResults(true);
      for (let i = 0; i < QUERIES[qIndex].results.length; i++) {
        if (cancelled) return;
        await new Promise((r) => setTimeout(r, 260));
        setActive(i);
      }
      await new Promise((r) => setTimeout(r, HOLD));
      if (cancelled) return;
      setShowResults(false);
      await new Promise((r) => setTimeout(r, CLEAR_PAUSE));
      if (cancelled) return;
      setQIndex((i) => (i + 1) % QUERIES.length);
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [qIndex]);

  return (
    <section className="relative py-24 md:py-32 border-t border-border-soft overflow-hidden">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-[0.08]" />
      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-accent mb-4">// ONE SHORTCUT AWAY</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
            Summon it from <span className="italic text-gradient">anywhere</span>
          </h2>
          <p className="mt-4 text-text-muted leading-relaxed max-w-md">
            A command palette that understands intent, not just keywords — deploys,
            explanations, and test insights are all one search away.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 text-xs font-mono text-text-muted border border-border rounded-lg px-3 py-2">
            <motion.span
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              Press
            </motion.span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-border">⌘</kbd>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-border">K</kbd>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-[#0a0c11]/95 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)] overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3.5 border-b border-border-soft">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-text-dim" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
              <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className="font-mono text-sm text-text">
              {typed}
              <span className="inline-block w-[6px] h-[14px] bg-accent/70 ml-0.5 align-middle animate-pulse" />
            </span>
          </div>

          <div className="min-h-[190px] p-2">
            <AnimatePresence mode="popLayout">
              {showResults &&
                QUERIES[qIndex].results.map((r, i) => (
                  <motion.div
                    key={r.label}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm ${
                      active === i ? "bg-accent/15 text-text" : "text-text-muted"
                    }`}
                  >
                    <span className="w-6 text-center text-accent/80">{r.icon}</span>
                    <span className="flex-1 truncate">{r.label}</span>
                    <span className="text-[10px] font-mono text-text-dim">{r.meta}</span>
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
