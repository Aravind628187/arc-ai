import { motion, useMotionValue, useTransform } from "framer-motion";

const FEATURES = [
  {
    title: "Codebase memory",
    desc: "ARC indexes your entire repo and keeps context across every session — no re-explaining.",
    icon: (
      <path d="M4 4h16v16H4z M4 9h16 M9 9v11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Agent orchestration",
    desc: "Spin up specialised agents for review, testing, and deploys that hand off work to each other.",
    icon: (
      <path d="M12 3l3 3-3 3-3-3 3-3zM4 15l3 3-3 3-3-3 3-3zM20 15l3 3-3 3-3-3 3-3zM12 9v3M12 12l-6 3M12 12l6 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Ticket triage",
    desc: "Incoming issues get read, tagged, prioritised, and drafted a first response automatically.",
    icon: (
      <path d="M4 5h16v4H4zM4 12h10v7H4zM17 12h3v7h-3z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Real-time everything",
    desc: "Every agent, log, and dashboard update streams live — nothing you look at is stale.",
    icon: (
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Enterprise-grade security",
    desc: "SSO, RBAC, audit logs, and rate limiting are built in from day one, not bolted on later.",
    icon: (
      <path d="M12 3l8 3.5v5c0 5-3.4 8.7-8 10.5-4.6-1.8-8-5.5-8-10.5v-5L12 3z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Deploy anywhere",
    desc: "Docker images and Kubernetes manifests out of the box — ship to your own infrastructure.",
    icon: (
      <path d="M12 2v6M5 9l7-4 7 4v6l-7 4-7-4V9z M12 22v-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

function TiltCard({ children, className, style, i }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useTransform(rx, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(ry, [-0.5, 0.5], [-8, 8]);

  function onMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    ry.set((e.clientX - rect.left) / rect.width - 0.5);
    rx.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function onMouseLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      custom={i}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800, ...style }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-mono text-xs tracking-[0.2em] text-accent mb-4">// ONE PLATFORM</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
            Every AI application, <span className="italic text-gradient">under one roof</span>
          </h2>
          <p className="mt-4 text-text-muted max-w-xl mx-auto">
            ARC unifies retrieval, agents, and delivery under a single design system, database,
            and permissions layer.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <TiltCard
              key={f.title}
              i={i}
              className="p-6 rounded-2xl border border-border bg-surface/60 transition-colors hover:border-white/20 will-change-transform"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent/20 to-accent-2/20 flex items-center justify-center text-accent mb-5">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                  {f.icon}
                </svg>
              </div>
              <h3 className="font-medium text-text mb-1.5">{f.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{f.desc}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
