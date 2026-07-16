import { useEffect, useRef, useState } from "react";

const RAMP = "·:-=+*#%@";
const LABELS = [
  { text: "THINKS IN\nYOUR CODEBASE", x: 0.06, y: 0.2, side: "left" },
  { text: "NEVER FORGETS\nA CONTEXT", x: 0.06, y: 0.52, side: "left" },
  { text: "LEARNS YOUR\nWORKFLOW", x: 0.94, y: 0.32, side: "right" },
  { text: "RUNS WHILE\nYOU SLEEP", x: 0.94, y: 0.68, side: "right" },
];

// Build the silhouette off-screen: an abstract "thinking head" made of
// simple vector geometry — not a photo, a mark. Returns brightness grid.
function buildParticles(cols, rows) {
  const off = document.createElement("canvas");
  off.width = cols;
  off.height = rows;
  const ctx = off.getContext("2d");
  ctx.clearRect(0, 0, cols, rows);
  ctx.fillStyle = "#fff";

  const cx = cols * 0.5;
  const cy = rows * 0.46;

  // head
  ctx.beginPath();
  ctx.ellipse(cx, cy, cols * 0.27, rows * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();

  // jaw taper
  ctx.beginPath();
  ctx.ellipse(cx, cy + rows * 0.3, cols * 0.19, rows * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();

  // neck + shoulders
  ctx.beginPath();
  ctx.moveTo(cx - cols * 0.14, cy + rows * 0.34);
  ctx.quadraticCurveTo(cx, cy + rows * 0.3, cx + cols * 0.14, cy + rows * 0.34);
  ctx.lineTo(cx + cols * 0.34, rows * 0.98);
  ctx.lineTo(cx - cols * 0.34, rows * 0.98);
  ctx.closePath();
  ctx.fill();

  // carve a subtle "circuit" notch pattern out of the head (cut-outs)
  ctx.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 5; i++) {
    const gy = cy - rows * 0.12 + i * rows * 0.05;
    ctx.fillRect(cx - cols * 0.16, gy, cols * (0.1 + (i % 2) * 0.08), rows * 0.012);
  }
  ctx.globalCompositeOperation = "source-over";

  const img = ctx.getImageData(0, 0, cols, rows).data;
  const particles = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const alpha = img[(y * cols + x) * 4 + 3];
      if (alpha > 40) {
        particles.push({ gx: x, gy: y, v: alpha / 255 });
      }
    }
  }
  return particles;
}

export default function AsciiPortrait() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);
  const startedRef = useRef(false);
  const progressRef = useRef(0);
  const [inView, setInView] = useState(false);
  const dims = useRef({ w: 0, h: 0, dpr: 1 });

  useEffect(() => {
    const el = containerRef.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.35 }
    );
    if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const cols = 64;
    const rows = 78;

    function resize() {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dims.current = { w: rect.width, h: rect.height, dpr };
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
    }
    resize();
    window.addEventListener("resize", resize);

    const base = buildParticles(cols, rows);
    particlesRef.current = base.map((p) => {
      const tx = p.gx / cols;
      const ty = p.gy / rows;
      return {
        tx,
        ty,
        v: p.v,
        // scattered starting point
        sx: Math.random(),
        sy: Math.random() * 0.4 - 0.2,
        char: RAMP[Math.min(RAMP.length - 1, Math.floor(p.v * RAMP.length))],
        delay: Math.random() * 0.6,
        seed: Math.random() * Math.PI * 2,
      };
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function ease(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function draw(ts) {
      const { w, h, dpr } = dims.current;
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const duration = reduceMotion ? 0.001 : 2.2;
      if (startedRef.current) {
        progressRef.current = Math.min(1, progressRef.current + 1 / 60 / duration);
      }
      const p = progressRef.current;
      const t = ts / 1000;

      for (const particle of particlesRef.current) {
        const local = Math.max(0, Math.min(1, (p - particle.delay * 0.4) / (1 - particle.delay * 0.4 || 1)));
        const e = ease(local);
        const x = (particle.sx + (particle.tx - particle.sx) * e) * w;
        const drift = Math.sin(t * 0.6 + particle.seed) * (1 - e) * 14;
        const y = (particle.sy + (particle.ty - particle.sy) * e) * h + drift;
        const alpha = 0.15 + 0.75 * particle.v * e;
        const hue = 222 + particle.tx * 40;
        ctx.fillStyle = `hsla(${hue}, 90%, ${62 + particle.v * 12}%, ${alpha})`;
        ctx.font = `${Math.max(9, w / cols) * 0.95}px "JetBrains Mono", monospace`;
        ctx.fillText(particle.char, x, y);
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    if (inView) startedRef.current = true;
  }, [inView]);

  return (
    <div ref={containerRef} className="relative w-full aspect-[4/5] max-w-md mx-auto select-none">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {LABELS.map((l, i) => (
        <div
          key={i}
          className={`hidden md:block absolute text-[11px] font-mono uppercase tracking-wider text-text-muted leading-tight whitespace-pre transition-opacity duration-700 ${
            inView ? "opacity-100" : "opacity-0"
          }`}
          style={{
            left: l.side === "left" ? undefined : `${l.x * 100}%`,
            right: l.side === "left" ? `${100 - l.x * 100}%` : undefined,
            top: `${l.y * 100}%`,
            textAlign: l.side === "left" ? "right" : "left",
            transitionDelay: `${600 + i * 120}ms`,
          }}
        >
          {l.text}
        </div>
      ))}
    </div>
  );
}
