const COLUMNS = [
  {
    title: "Platform",
    links: ["Codebase memory", "Agent orchestration", "Ticket triage", "Docs"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Documentation", "API reference", "Status", "Security"],
  },
];

export default function Footer() {
  return (
    <footer id="docs" className="relative z-10 border-t border-border-soft py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-7 h-7 rounded-md bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none">
                  <path d="M12 2 L4 20 M12 2 L20 20 M7.5 14 H16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-display text-lg">ARC</span>
            </div>
            <p className="text-sm text-text-muted max-w-[220px]">The AI that thinks in your workflow.</p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-medium text-text mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-text-muted hover:text-text transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-border-soft flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-text-dim">
          <span>© {new Date().getFullYear()} ARC. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-text-muted transition-colors">Privacy</a>
            <a href="#" className="hover:text-text-muted transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
