import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const PHASES = ["idle", "listening", "transcribing", "thinking", "answer"];
const QUERY = "Why is checkout slow on mobile?";
const ANSWER =
  "A third-party analytics script blocks the main thread for ~400ms on load. I deferred it and lazy-load it after first paint — mobile TTI drops from 3.8s to 2.1s.";

export default function VoiceDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [phase, setPhase] = useState("idle");
  const [heard, setHeard] = useState("");
  const [answer, setAnswer] = useState("");
  const [bars, setBars] = useState(Array(24).fill(4));

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;

    async function run() {
      while (!cancelled) {
        setPhase("listening");
        setHeard("");
        setAnswer("");
        await new Promise((r) => setTimeout(r, 1800));
        if (cancelled) return;

        setPhase("transcribing");
        for (let i = 1; i <= QUERY.length; i++) {
          if (cancelled) return;
          await new Promise((r) => setTimeout(r, 28));
          setHeard(QUERY.slice(0, i));
        }
        await new Promise((r) => setTimeout(r, 500));

        setPhase("thinking");
        await new Promise((r) => setTimeout(r, 1200));
        if (cancelled) return;

        setPhase("answer");
        for (let i = 1; i <= ANSWER.length; i++) {
          if (cancelled) return;
          await new Promise((r) => setTimeout(r, 12));
          setAnswer(ANSWER.slice(0, i));
        }
        await new Promise((r) => setTimeout(r, 2600));
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [inView]);

  useEffect(() => {
    if (phase !== "listening") return;
    const id = setInterval(() => {
      setBars((prev) => prev.map(() => 4 + Math.random() * 26));
    }, 110);
    return () => clearInterval(id);
  }, [phase]);

  return (
    <section ref={ref} className="relative py-24 md:py-32 border-t border-border-soft overflow-hidden">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-[0.06]" />
      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-accent mb-4">// OR JUST TALK TO IT</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
            Ask out loud, <span className="italic text-gradient">get it fixed</span>
          </h2>
          <p className="mt-4 text-text-muted leading-relaxed max-w-md">
            Voice mode works exactly like chat — ask a question in a standup, get a
            transcript, a root cause, and a shipped fix before the meeting ends.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface/50 p-7 min-h-[300px] flex flex-col">
          <div className="flex items-center gap-4">
            <div className="relative w-14 h-14 shrink-0">
              {phase === "listening" && (
                <span className="absolute inset-0 rounded-full bg-accent/30 animate-ping" />
              )}
              <div
                className={`relative w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                  phase === "listening"
                    ? "bg-gradient-to-br from-accent to-accent-2"
                    : "bg-surface-2 border border-border"
                }`}
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none">
                  <rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M5 11a7 7 0 0014 0M12 18v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            <div className="flex items-end gap-[3px] h-9 flex-1">
              {bars.map((b, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-full bg-accent/60 transition-all duration-100"
                  style={{ height: `${phase === "listening" ? b : 4}px`, opacity: phase === "listening" ? 0.85 : 0.25 }}
                />
              ))}
            </div>
          </div>

          <p className="mt-4 text-[11px] font-mono uppercase tracking-wider text-text-dim">
            {phase === "idle" && "—"}
            {phase === "listening" && "Listening…"}
            {phase === "transcribing" && "Transcribing…"}
            {phase === "thinking" && "ARC is thinking…"}
            {phase === "answer" && "ARC replied"}
          </p>

          <div className="mt-3 flex-1">
            {heard && (
              <p className="text-text text-[15px] leading-relaxed">
                "{heard}
                {phase === "transcribing" && <span className="inline-block w-1.5 h-4 bg-accent/70 ml-0.5 align-middle animate-pulse" />}
                {phase !== "transcribing" && heard && '"'}
              </p>
            )}
            {(phase === "thinking" || phase === "answer") && (
              <div className="mt-4 rounded-xl border border-accent/20 bg-accent/10 px-4 py-3 text-sm text-text leading-relaxed">
                {phase === "thinking" ? (
                  <span className="flex gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce [animation-delay:-0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce [animation-delay:-0.1s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" />
                  </span>
                ) : (
                  answer
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
