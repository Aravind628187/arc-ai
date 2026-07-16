const INTEGRATIONS = [
  "GitHub", "GitLab", "Linear", "Jira", "Slack", "Notion",
  "VS Code", "Vercel", "Docker", "Kubernetes", "Postgres", "Datadog",
];

export default function Marquee() {
  const list = [...INTEGRATIONS, ...INTEGRATIONS];
  return (
    <section className="relative py-16 border-t border-border-soft overflow-hidden">
      <p className="text-center font-mono text-xs tracking-[0.2em] text-text-dim mb-8">
        // WORKS WHERE YOU ALREADY WORK
      </p>
      <div className="relative [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10">
          {list.map((name, i) => (
            <span
              key={i}
              className="shrink-0 font-display text-xl sm:text-2xl text-text-dim hover:text-text-muted transition-colors"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
