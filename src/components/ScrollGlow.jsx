import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollGlow() {
  const { scrollYProgress } = useScroll();
  const top = useTransform(scrollYProgress, [0, 1], ["-10%", "120%"]);
  const hue = useTransform(scrollYProgress, [0, 0.5, 1], [0, 20, -10]);
  const filter = useTransform(hue, (h) => `hue-rotate(${h}deg)`);

  return (
    <motion.div
      className="fixed left-1/2 -translate-x-1/2 w-[1100px] h-[1100px] rounded-full pointer-events-none z-0"
      style={{
        top,
        filter,
        background: "radial-gradient(circle, rgba(76,124,255,0.10), transparent 62%)",
      }}
    />
  );
}
