import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.4 });
  const dotX = useSpring(x, { stiffness: 800, damping: 40, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 800, damping: 40, mass: 0.2 });
  const bodyClassAdded = useRef(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.body.classList.add("cursor-none-desktop");
    bodyClassAdded.current = true;

    function move(e) {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target.closest?.("a, button, [data-cursor-hover]");
      setHovering(Boolean(target));
    }
    function down() {
      setClicking(true);
    }
    function up() {
      setClicking(false);
    }

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      if (bodyClassAdded.current) document.body.classList.remove("cursor-none-desktop");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-[100] pointer-events-none rounded-full border border-accent/70 mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: hovering ? 52 : 30,
          height: hovering ? 52 : 30,
        }}
        animate={{ scale: clicking ? 0.8 : 1, opacity: hovering ? 0.9 : 0.6 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className="fixed top-0 left-0 z-[100] pointer-events-none rounded-full bg-accent"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%", width: 6, height: 6 }}
        animate={{ scale: hovering ? 0 : 1 }}
      />
    </>
  );
}
