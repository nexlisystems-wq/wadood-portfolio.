import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, personal } from "@/data/portfolio";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("#hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="section-container">
          <nav
            className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 md:px-6 ${
              scrolled ? "glass shadow-glow-sm" : "bg-transparent"
            }`}
            aria-label="Primary"
          >
            <a
              href="#hero"
              data-cursor-hover
              className="font-display text-lg font-bold tracking-tight text-bone"
            >
              WR<span className="text-crimson">.</span>
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-cursor-hover
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active === link.href
                        ? "text-bone"
                        : "text-bone-500 hover:text-bone"
                    }`}
                  >
                    {active === link.href && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full bg-crimson-500/15 ring-1 ring-crimson-500/40"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href="#contact"
                data-cursor-hover
                className="rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105"
              >
                Hire Me
              </a>
            </div>

            <button
              type="button"
              data-cursor-hover
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full text-bone transition-colors hover:bg-void-300 lg:hidden"
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu onClose={() => setMobileOpen(false)} active={active} />
        )}
      </AnimatePresence>

      <span className="sr-only">{personal.name} site navigation</span>
    </>
  );
}
