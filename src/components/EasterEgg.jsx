import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CHARS = "ARC01{}<>/*+=-#";

function RainCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cols = Math.floor(w / 18);
    const drops = Array.from({ length: cols }, () => Math.random() * -h);
    let raf;
    let frame = 0;
    const maxFrames = 150;

    function draw() {
      frame++;
      ctx.fillStyle = "rgba(7,8,11,0.18)";
      ctx.fillRect(0, 0, w, h);
      ctx.font = "14px JetBrains Mono, monospace";
      for (let i = 0; i < cols; i++) {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        const alpha = frame > maxFrames - 30 ? Math.max(0, (maxFrames - frame) / 30) : 1;
        ctx.fillStyle = `rgba(120,130,255,${0.7 * alpha})`;
        ctx.fillText(char, i * 18, drops[i]);
        drops[i] += 16;
        if (drops[i] > h && Math.random() > 0.975) drops[i] = 0;
      }
      if (frame < maxFrames) raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} className="fixed inset-0 z-[90] pointer-events-none" />;
}

export default function EasterEgg() {
  const [active, setActive] = useState(false);
  const buffer = useRef("");

  useEffect(() => {
    function onKey(e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key.length !== 1) return;
      buffer.current = (buffer.current + key).slice(-3);
      if (buffer.current === "arc") {
        setActive(true);
        buffer.current = "";
        setTimeout(() => setActive(false), 2600);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <RainCanvas />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="fixed inset-0 z-[91] flex items-center justify-center pointer-events-none"
          >
            <span className="font-display italic text-4xl sm:text-5xl text-gradient">
              you found ARC
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
