import { createContext, useCallback, useContext, useRef, useState } from "react";

const SoundCtx = createContext(null);

let sharedAudioCtx = null;
function getAudioCtx() {
  if (!sharedAudioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) sharedAudioCtx = new AC();
  }
  return sharedAudioCtx;
}

export function SoundProvider({ children }) {
  const [enabled, setEnabled] = useState(false);
  const lastPlayed = useRef(0);

  const play = useCallback(
    (freq, duration, type, gain) => {
      if (!enabled) return;
      const now = performance.now();
      if (now - lastPlayed.current < 40) return;
      lastPlayed.current = now;
      const ctx = getAudioCtx();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.value = gain;
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(g).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    },
    [enabled]
  );

  const hover = useCallback(() => play(720, 0.04, "sine", 0.03), [play]);
  const click = useCallback(() => play(340, 0.09, "triangle", 0.06), [play]);

  const toggle = useCallback(() => {
    setEnabled((e) => {
      const next = !e;
      if (next) {
        const ctx = getAudioCtx();
        if (ctx && ctx.state === "suspended") ctx.resume();
      }
      return next;
    });
  }, []);

  return <SoundCtx.Provider value={{ enabled, toggle, hover, click }}>{children}</SoundCtx.Provider>;
}

export function useSound() {
  const ctx = useContext(SoundCtx);
  if (!ctx) return { enabled: false, toggle: () => {}, hover: () => {}, click: () => {} };
  return ctx;
}
