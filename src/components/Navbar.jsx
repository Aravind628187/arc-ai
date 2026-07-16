import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSound } from "./SoundContext.jsx";

const LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { enabled, toggle, hover, click } = useSound();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-bg/80 backdrop-blur-lg border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="relative w-7 h-7 rounded-md bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center overflow-hidden">
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-white relative z-10" fill="none">
              <path d="M12 2 L4 20 M12 2 L20 20 M7.5 14 H16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="font-display text-[1.15rem] tracking-tight text-text">ARC</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onMouseEnter={hover}
              className="text-sm text-text-muted hover:text-text transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggle}
            data-cursor-hover
            aria-label={enabled ? "Mute interface sound" : "Enable interface sound"}
            title={enabled ? "Sound on" : "Sound off"}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-border text-text-muted hover:text-text hover:bg-white/5 transition-colors"
          >
            {enabled ? (
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none">
                <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
                <path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none">
                <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
                <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </button>
          <a href="#signin" onMouseEnter={hover} className="hidden sm:block text-sm text-text-muted hover:text-text transition-colors">
            Sign in
          </a>
          <a
            href="#cta"
            onMouseEnter={hover}
            onClick={click}
            className="text-sm font-medium px-4 py-2 rounded-full bg-gradient-to-r from-accent to-accent-2 text-white hover:brightness-110 transition-all shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
          >
            Get started
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
