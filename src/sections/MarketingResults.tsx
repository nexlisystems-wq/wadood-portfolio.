import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { marketingCaseStudies } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import AnimatedCounter from "@/components/AnimatedCounter";

export default function MarketingResults() {
  return (
    <section id="results" className="relative py-14 md:py-20">
      <div className="section-container">
        <SectionHeading
          eyebrow="Marketing Results"
          title="Numbers that back up the design work"
          description="A snapshot of the metrics I track for every campaign — traffic, leads, ROAS and revenue."
        />

        {marketingCaseStudies.map((study) => (
          <div key={study.id} className="mt-12">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <h3 className="font-display text-lg font-semibold text-bone">{study.client}</h3>
              <span className="font-mono text-xs text-bone-500">{study.period}</span>
              {study.isDemo && (
                <span className="rounded-full bg-crimson-500/10 px-3 py-1 text-[11px] font-medium text-crimson-300 ring-1 ring-crimson-500/30">
                  Placeholder data — replace with real client stats
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {study.metrics.map((m, i) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="overflow-hidden rounded-2xl border border-void-400 bg-void-100 p-4 sm:p-5"
                >
                  <AnimatedCounter
                    value={m.value}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    decimals={m.value % 1 !== 0 ? 2 : 0}
                    className={`block font-display font-bold text-bone leading-tight ${
                      m.value >= 1000000
                        ? "text-lg sm:text-xl md:text-2xl"
                        : m.value >= 1000
                        ? "text-xl sm:text-2xl md:text-3xl"
                        : "text-2xl md:text-3xl"
                    }`}
                  />
                  <span className="mt-1 block text-xs text-bone-500">{m.label}</span>
                  {m.change && (
                    <span
                      className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${
                        m.trend === "down" ? "text-bone-500" : "text-crimson-400"
                      }`}
                    >
                      {m.trend === "down" ? <TrendingDown size={12} /> : <TrendingUp size={12} />}
                      {m.change}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
