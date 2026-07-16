import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: 4208, suffix: "", label: "Agents running right now" },
  { value: 92, suffix: "%", label: "Tickets triaged without a human" },
  { value: 1.4, suffix: "s", label: "Median response time", decimals: 1 },
  { value: 18, suffix: "M", label: "Lines of code indexed" },
];

function useCountUp(target, inView, decimals = 0, duration = 1.6) {
  const [val, setVal] = useState(0);
  const raf = useRef(null);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) raf.current = requestAnimationFrame(tick);
    }
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [inView, target, duration]);
  return decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString();
}

function Stat({ s }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const display = useCountUp(s.value, inView, s.decimals);
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-3xl sm:text-4xl text-gradient tabular-nums">
        {display}
        {s.suffix}
      </p>
      <p className="mt-2 text-xs sm:text-sm text-text-muted">{s.label}</p>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section className="relative py-14 border-y border-border-soft">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8"
      >
        {STATS.map((s) => (
          <Stat key={s.label} s={s} />
        ))}
      </motion.div>
    </section>
  );
}
