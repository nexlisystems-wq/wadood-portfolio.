import { navLinks, socialLinks, personal } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-void-300 py-12">
      <div className="section-container flex flex-col items-center gap-8 md:flex-row md:justify-between">
        <a href="#hero" className="font-display text-lg font-bold text-bone">
          WR<span className="text-crimson">.</span>
        </a>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} data-cursor-hover className="text-sm text-bone-500 transition-colors hover:text-crimson">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-4">
          {socialLinks.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target={s.url.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="text-sm text-bone-500 transition-colors hover:text-crimson"
              data-cursor-hover
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-bone-500/70">
        © {year} {personal.name}. Built with React, Three.js &amp; a lot of red.
      </p>
    </footer>
  );
}
