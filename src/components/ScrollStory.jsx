import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const STEPS = [
  {
    tag: "01 · READ",
    title: "It reads everything first",
    desc: "The full repo, the linked ticket, last week's incident thread — ARC builds context before it writes a single line.",
    visual: (
      <div className="grid grid-cols-3 gap-2 w-48">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="h-10 rounded-md bg-white/5 border border-white/10" style={{ animationDelay: `${i * 0.1}s` }} />
        ))}
      </div>
    ),
  },
  {
    tag: "02 · PLAN",
    title: "Then it writes a plan, not just code",
    desc: "A short, reviewable plan of the steps it intends to take — so you're never surprised by what changed and why.",
    visual: (
      <div className="space-y-2 w-56">
        {["Reproduce the failure", "Isolate the race condition", "Patch + add regression test"].map((t, i) => (
          <div key={t} className="flex items-center gap-2 text-xs text-text-muted font-mono">
            <span className="w-4 h-4 rounded-full border border-accent/50 flex items-center justify-center text-[9px] text-accent">
              {i + 1}
            </span>
            {t}
          </div>
        ))}
      </div>
    ),
  },
  {
    tag: "03 · ACT",
    title: "It makes the change, safely",
    desc: "Edits land in a branch, never on main. Every file it touches is one you can diff, revert, or amend by hand.",
    visual: (
      <div className="font-mono text-xs space-y-1 w-56">
        <p className="text-signal">+ mutex.Lock()</p>
        <p className="text-signal">+ defer mutex.Unlock()</p>
        <p className="text-[#ff6b6b] line-through opacity-60">- // TODO: handle race</p>
      </div>
    ),
  },
  {
    tag: "04 · VERIFY",
    title: "And proves the fix holds",
    desc: "Full test suite, not just the one file. If anything regresses, ARC catches it before you ever see the PR.",
    visual: (
      <div className="w-56">
        <div className="flex justify-between text-xs font-mono text-text-muted mb-1.5">
          <span>Test suite</span>
          <span className="text-signal">312 / 312</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-signal to-accent rounded-full" />
        </div>
      </div>
    ),
  },
];

export default function ScrollStory() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // translateX driven by vertical scroll — the "horizontal hijack" effect
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${(STEPS.length - 1) * 100}%`]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="relative border-t border-border-soft" style={{ height: `${STEPS.length * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <div className="max-w-6xl mx-auto px-6 w-full mb-10">
          <p className="font-mono text-xs tracking-[0.2em] text-accent mb-4">// HOW ARC THINKS</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
            Four steps, <span className="italic text-gradient">no black box</span>
          </h2>
        </div>

        <motion.div className="flex" style={{ x }}>
          {STEPS.map((s) => (
            <div key={s.tag} className="w-screen shrink-0 flex items-center justify-center px-6">
              <div className="max-w-3xl w-full grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <span className="font-mono text-xs text-accent tracking-widest">{s.tag}</span>
                  <h3 className="font-display text-2xl sm:text-3xl mt-3 mb-4">{s.title}</h3>
                  <p className="text-text-muted leading-relaxed max-w-md">{s.desc}</p>
                </div>
                <div className="flex justify-center md:justify-start p-8 rounded-2xl border border-border-soft bg-surface/40">
                  {s.visual}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="max-w-6xl mx-auto px-6 w-full mt-10">
          <div className="h-1 rounded-full bg-white/5 overflow-hidden">
            <motion.div className="h-full bg-gradient-to-r from-accent to-accent-2 rounded-full" style={{ width: progressWidth }} />
          </div>
          <div className="flex justify-between mt-3">
            {STEPS.map((s) => (
              <span key={s.tag} className="text-[10px] font-mono text-text-dim">
                {s.tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
