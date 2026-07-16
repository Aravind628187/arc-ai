import { motion } from "framer-motion";

const TIERS = [
  {
    name: "Starter",
    desc: "For individuals exploring the platform.",
    price: "$0",
    cta: "Get started",
    highlight: false,
    features: ["1 workspace", "Core agent", "Community support", "1,000 credits/mo"],
  },
  {
    name: "Pro",
    desc: "For teams shipping real AI products.",
    price: "$49",
    cta: "Get started",
    highlight: true,
    features: [
      "Unlimited workspaces",
      "All agent modules",
      "Priority support",
      "50,000 credits/mo",
      "Multi-agent orchestration",
    ],
  },
  {
    name: "Enterprise",
    desc: "For organisations that need scale and control.",
    price: "Custom",
    cta: "Contact sales",
    highlight: false,
    features: ["SSO & SCIM", "Dedicated infrastructure", "Custom SLAs", "Audit logs & compliance", "White-glove onboarding"],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-mono text-xs tracking-[0.2em] text-accent mb-4">// PRICING</p>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight">Simple, transparent pricing</h2>
          <p className="mt-4 text-text-muted">Start free. Scale when you're ready.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {TIERS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`relative rounded-2xl p-7 border ${
                t.highlight
                  ? "border-accent/50 bg-gradient-to-b from-accent/10 to-transparent shadow-[0_20px_60px_-25px_rgba(76,124,255,0.6)] md:-translate-y-3"
                  : "border-border bg-surface/50"
              }`}
            >
              {t.highlight && (
                <span className="absolute -top-3 left-7 text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-full bg-gradient-to-r from-accent to-accent-2 text-white">
                  MOST POPULAR
                </span>
              )}
              <h3 className="font-display text-xl">{t.name}</h3>
              <p className="text-sm text-text-muted mt-1.5 min-h-[2.5rem]">{t.desc}</p>
              <p className="mt-4 mb-6">
                <span className="text-4xl font-display">{t.price}</span>
                {t.price !== "Custom" && <span className="text-text-muted text-sm">/mo</span>}
              </p>
              <ul className="space-y-2.5 mb-8">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-text-muted">
                    <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0 text-signal" fill="none">
                      <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`block text-center text-sm font-medium py-2.5 rounded-full transition-all ${
                  t.highlight
                    ? "bg-gradient-to-r from-accent to-accent-2 text-white hover:brightness-110"
                    : "border border-border text-text hover:bg-white/5"
                }`}
              >
                {t.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
