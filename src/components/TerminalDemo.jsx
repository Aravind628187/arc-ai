import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

// Each line: { prompt: true/false, text, color }
const SCRIPT = [
  { prompt: true, text: "arc run fix --repo payments-service" },
  { text: "→ reading 412 files across payments-service", color: "text-text-dim" },
  { text: "→ found flaky test: refund_test.go:88", color: "text-text-dim" },
  { text: "→ root cause: race condition on ledger write", color: "text-warn" },
  { text: "✓ patch generated — 14 lines, 2 files", color: "text-signal" },
  { text: "✓ tests passing (312/312)", color: "text-signal" },
  { prompt: true, text: "arc pr open --reviewer @maya" },
  { text: "→ opened PR #482 · awaiting review", color: "text-accent" },
];

const TYPE_SPEED = 18; // ms per char
const LINE_PAUSE = 260;
const RESTART_PAUSE = 2200;

export default function TerminalDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [lines, setLines] = useState([]);
  const [cursorOn, setCursorOn] = useState(true);
  const runningRef = useRef(false);

  useEffect(() => {
    const blink = setInterval(() => setCursorOn((c) => !c), 500);
    return () => clearInterval(blink);
  }, []);

  useEffect(() => {
    if (!inView || runningRef.current) return;
    runningRef.current = true;
    let cancelled = false;

    async function play() {
      while (!cancelled) {
        setLines([]);
        for (let i = 0; i < SCRIPT.length; i++) {
          if (cancelled) return;
          const { text } = SCRIPT[i];
          for (let c = 1; c <= text.length; c++) {
            if (cancelled) return;
            await new Promise((r) => setTimeout(r, TYPE_SPEED));
            setLines((prev) => {
              const copy = [...prev];
              copy[i] = { ...SCRIPT[i], display: text.slice(0, c) };
              return copy;
            });
          }
          await new Promise((r) => setTimeout(r, LINE_PAUSE));
        }
        await new Promise((r) => setTimeout(r, RESTART_PAUSE));
      }
    }
    play();
    return () => {
      cancelled = true;
    };
  }, [inView]);

  return (
    <section className="relative py-24 md:py-32 border-t border-border-soft overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-accent mb-4">// AUTONOMOUS EXECUTION</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
            Watch it <span className="italic text-gradient">actually ship</span>
          </h2>
          <p className="mt-4 text-text-muted leading-relaxed max-w-md">
            ARC doesn't just suggest a diff — it reads the failure, writes the fix,
            runs your test suite, and opens the pull request. You review, it merges.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Root-cause analysis", "Self-testing", "Auto PR"].map((t) => (
              <span key={t} className="text-xs font-mono px-3 py-1.5 rounded-full border border-border text-text-muted">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div ref={ref} className="rounded-xl border border-border bg-[#0a0c11] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] overflow-hidden">
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border-soft">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            <span className="ml-3 font-mono text-[11px] text-text-dim">arc — agent session</span>
          </div>
          <div className="p-5 font-mono text-[13px] leading-[1.9] min-h-[320px]">
            {lines.map((l, i) => (
              <div key={i} className={l.color || "text-text-muted"}>
                {l.prompt && <span className="text-accent">$ </span>}
                {l.display}
                {i === lines.length - 1 && cursorOn && <span className="inline-block w-[7px] h-[14px] bg-accent/70 ml-0.5 align-middle" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
