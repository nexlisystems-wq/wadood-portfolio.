import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const categories = ["All", "Frontend", "Backend", "Design", "Marketing", "Tools", "Soft Skills"] as const;
type FilterCategory = (typeof categories)[number];

export default function Skills() {
  const [active, setActive] = useState<FilterCategory>("All");
  const filtered = active === "All" ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="relative py-14 md:py-20">
      <div className="section-container">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills across the full stack of building &amp; growth"
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              data-cursor-hover
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                active === c
                  ? "bg-crimson text-white shadow-glow-sm"
                  : "bg-void-200 text-bone-500 hover:bg-void-300 hover:text-bone"
              }`}
              aria-pressed={active === c}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          <AnimatePresence mode="wait">
            {filtered.map((skill, i) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-bone">{skill.name}</span>
                  <span className="font-mono text-xs text-crimson-400">{skill.level}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-void-300">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut", delay: i * 0.06 }}
                    className="h-full rounded-full bg-gradient-to-r from-crimson-700 via-crimson to-crimson-300 shadow-glow-sm"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
