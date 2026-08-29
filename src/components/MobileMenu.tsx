import { motion } from "framer-motion";
import { navLinks, socialLinks } from "@/data/portfolio";

interface Props {
  onClose: () => void;
  active: string;
}

export default function MobileMenu({ onClose, active }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[65] flex flex-col bg-void/98 backdrop-blur-xl lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div className="section-container flex h-full flex-col justify-center gap-2 py-24">
        {navLinks.map((link, i) => (
          <motion.a
            key={link.href}
            href={link.href}
            onClick={onClose}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className={`border-b border-void-300 py-4 font-display text-3xl font-semibold transition-colors ${
              active === link.href ? "text-crimson" : "text-bone hover:text-crimson-300"
            }`}
          >
            {link.label}
          </motion.a>
        ))}

        <div className="mt-10 flex flex-wrap gap-4">
          {socialLinks.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target={s.url.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              onClick={onClose}
              className="rounded-full border border-void-400 px-4 py-2 text-sm text-bone-500 transition-colors hover:border-crimson hover:text-crimson"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
