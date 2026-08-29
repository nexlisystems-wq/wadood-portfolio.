import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clients } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const groups = ["Active Brands", "Non Active", "Web + Marketing"] as const;
type ClientGroup = (typeof groups)[number];

export default function Clients() {
  const [active, setActive] = useState<ClientGroup>("Active Brands");
  const filtered = clients.filter((c) => (c.group ?? "Active Brands") === active);

  return (
    <section id="clients" className="relative py-14 md:py-20">
      <div className="section-container">
        <SectionHeading
          eyebrow="Trusted By"
          title="Brands I've helped grow"
          align="center"
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {groups.map((g) => (
            <button
              key={g}
              type="button"
              data-cursor-hover
              onClick={() => setActive(g)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                active === g
                  ? "bg-crimson text-white shadow-glow-sm"
                  : "bg-void-200 text-bone-500 hover:bg-void-300 hover:text-bone"
              }`}
              aria-pressed={active === g}
            >
              {g}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <div key={active} className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.length === 0 && (
              <p className="col-span-full text-center text-sm text-bone-500">
                No clients in this category yet.
              </p>
            )}
            {filtered.map((c, i) => (
            <motion.a
              key={c.id}
              href={c.url}
              target={c.url ? "_blank" : undefined}
              rel="noreferrer"
              data-cursor-hover
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 8) * 0.05 }}
              className="group flex items-start gap-4 rounded-2xl border border-void-400 bg-void-100 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-crimson-500/50 hover:shadow-glow-sm"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-bone">
                {c.logo ? (
                  <img
                    src={c.logo}
                    alt={c.name}
                    className="h-full w-full object-contain p-2"
                    loading="lazy"
                  />
                ) : (
                  <span className="font-display text-sm font-semibold text-void">
                    {c.name.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-bone transition-colors group-hover:text-bone">
                  {c.name}
                </h3>
                {c.industry && (
                  <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wide text-crimson-400">
                    {c.industry}
                  </span>
                )}
                {c.description && (
                  <p className="mt-2 text-sm leading-relaxed text-bone-500">
                    {c.description}
                  </p>
                )}
              </div>
            </motion.a>
          ))}
          </div>
        </AnimatePresence>
      </div>
    </section>
  );
}
