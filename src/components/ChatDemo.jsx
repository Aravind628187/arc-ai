import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const CONVO = [
  { from: "user", text: "Why did the refund test start flaking last night?" },
  {
    from: "ai",
    text: "Two concurrent writes hit the ledger table before the lock was released. I patched refund_test.go and ledger.go — tests are green now. Want me to open the PR?",
  },
  { from: "user", text: "Yes, tag Maya as reviewer." },
  { from: "ai", text: "Done — PR #482 is open and Maya's been notified. I'll ping you when she reviews." },
];

function useStreamText(text, active, speed = 14) {
  const [out, setOut] = useState("");
  useEffect(() => {
    if (!active) return;
    setOut("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [active, text, speed]);
  return out;
}

function Bubble({ msg, active, isLast }) {
  const streamed = useStreamText(msg.text, active && msg.from === "ai");
  const shown = msg.from === "ai" ? streamed : msg.text;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed ${
          msg.from === "user"
            ? "bg-surface-2 text-text rounded-br-sm"
            : "bg-gradient-to-br from-accent/15 to-accent-2/15 border border-accent/20 text-text rounded-bl-sm"
        }`}
      >
        {shown}
        {msg.from === "ai" && active && shown.length < msg.text.length && (
          <span className="inline-block w-1.5 h-3.5 bg-accent/70 ml-0.5 align-middle animate-pulse" />
        )}
      </div>
    </motion.div>
  );
}

export default function ChatDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    setStep(1);
    let cancelled = false;
    async function play() {
      for (let i = 1; i < CONVO.length; i++) {
        const dur = CONVO[i].from === "ai" ? CONVO[i].text.length * 14 + 700 : 900;
        await new Promise((r) => setTimeout(r, dur));
        if (cancelled) return;
        setStep(i + 1);
      }
    }
    play();
    return () => {
      cancelled = true;
    };
  }, [inView]);

  return (
    <section className="relative py-24 md:py-32 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        <div ref={ref} className="order-2 md:order-1 rounded-2xl border border-border bg-surface/50 p-5 min-h-[360px] flex flex-col justify-end gap-4">
          <AnimatePresence>
            {CONVO.slice(0, step).map((m, i) => (
              <Bubble key={i} msg={m} active={i === step - 1} isLast={i === step - 1} />
            ))}
          </AnimatePresence>
        </div>

        <div className="order-1 md:order-2">
          <p className="font-mono text-xs tracking-[0.2em] text-accent mb-4">// TALK TO IT LIKE A TEAMMATE</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
            Ask questions, <span className="italic text-gradient">get real answers</span>
          </h2>
          <p className="mt-4 text-text-muted leading-relaxed max-w-md">
            No dashboards to dig through. ARC already read the logs, the diff, and the
            test run — so it can just tell you what happened, and what it did about it.
          </p>
        </div>
      </div>
    </section>
  );
}
