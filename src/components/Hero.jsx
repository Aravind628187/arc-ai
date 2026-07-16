import { motion } from "framer-motion";
import AsciiPortrait from "./AsciiPortrait.jsx";
import NeuralBackground from "./NeuralBackground.jsx";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section id="top" className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden">
      <NeuralBackground className="absolute inset-0 z-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-[radial-gradient(circle,rgba(76,124,255,0.16),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-[0.15] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_10%,black,transparent)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="font-mono text-xs tracking-[0.2em] text-accent mb-6"
          >
            // AGENTIC INTELLIGENCE
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display text-[2.6rem] leading-[1.08] sm:text-6xl sm:leading-[1.05] tracking-tight"
          >
            The AI that
            <br />
            <span className="italic text-gradient">thinks in your workflow</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 text-text-muted text-lg leading-relaxed max-w-md"
          >
            ARC reads your codebase, your tickets, and your context — then acts.
            One agent, every workflow, no babysitting required.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              id="cta"
              href="#pricing"
              className="group relative px-6 py-3 rounded-full bg-gradient-to-r from-accent to-accent-2 text-white text-sm font-medium overflow-hidden shadow-[0_0_30px_-8px_rgba(76,124,255,0.7)] hover:shadow-[0_0_40px_-6px_rgba(76,124,255,0.9)] transition-shadow"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start building free
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none">
                  <path d="M2 8h11M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
            <a
              href="#platform"
              className="px-6 py-3 rounded-full border border-border text-sm text-text hover:bg-surface transition-colors"
            >
              Watch the demo
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex items-center gap-6 text-text-dim text-xs font-mono"
          >
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse" /> 4,208 agents running now
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <AsciiPortrait />
        </motion.div>
      </div>
    </section>
  );
}
