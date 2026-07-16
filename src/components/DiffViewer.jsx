import { motion } from "framer-motion";

const LINES = [
  { t: "ctx", code: "func (l *Ledger) Write(entry Entry) error {" },
  { t: "del", code: "    return l.db.Insert(entry)" },
  { t: "add", code: "    l.mu.Lock()" },
  { t: "add", code: "    defer l.mu.Unlock()" },
  { t: "add", code: "    return l.db.Insert(entry)" },
  { t: "ctx", code: "}" },
];

const rowClass = {
  add: "bg-signal/10 text-signal border-l-2 border-signal",
  del: "bg-[#ff6b6b]/10 text-[#ff6b6b]/80 border-l-2 border-[#ff6b6b]/60 line-through decoration-[#ff6b6b]/40",
  ctx: "text-text-muted border-l-2 border-transparent",
};

const prefix = { add: "+", del: "-", ctx: " " };

export default function DiffViewer() {
  const additions = LINES.filter((l) => l.t === "add").length;
  const deletions = LINES.filter((l) => l.t === "del").length;

  return (
    <section className="relative py-24 md:py-32 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        <div className="order-2 md:order-1 rounded-xl border border-border bg-[#0a0c11] overflow-hidden shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border-soft">
            <span className="font-mono text-[11px] text-text-dim">ledger.go</span>
            <span className="font-mono text-[11px] flex items-center gap-2">
              <span className="text-signal">+{additions}</span>
              <span className="text-[#ff6b6b]/80">-{deletions}</span>
            </span>
          </div>
          <div className="py-2">
            {LINES.map((l, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: i * 0.12, duration: 0.4 }}
                className={`px-4 py-1 font-mono text-[12.5px] whitespace-pre ${rowClass[l.t]}`}
              >
                <span className="inline-block w-4 opacity-60">{prefix[l.t]}</span>
                {l.code}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="order-1 md:order-2">
          <p className="font-mono text-xs tracking-[0.2em] text-accent mb-4">// SMALL, REVIEWABLE DIFFS</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
            Changes you can <span className="italic text-gradient">actually read</span>
          </h2>
          <p className="mt-4 text-text-muted leading-relaxed max-w-md">
            ARC favors the smallest fix that solves the root cause — not a rewrite.
            Every diff comes with the one-line reason it exists.
          </p>
        </div>
      </div>
    </section>
  );
}
