import { motion } from "framer-motion";
import { personal, stats } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import AnimatedCounter from "@/components/AnimatedCounter";

export default function About() {
  return (
    <section id="about" className="relative py-14 md:py-20">
      <div className="section-container grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-crimson-500/30 via-transparent to-transparent blur-2xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-crimson-500/30 shadow-glow">
            <img
              src={personal.profileImage}
              alt={personal.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />
          </div>
          <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full border border-crimson-500/40 animate-spin-slow" />
          <div className="pointer-events-none absolute -bottom-8 -left-8 h-16 w-16 rounded-2xl border border-bone-500/20 animate-float-slow" />
        </motion.div>

        <div>
          <SectionHeading
            eyebrow="About Me"
            title="Design, code, and growth strategy — in one hire."
          />

          <div className="mt-6 space-y-4">
            {personal.bio.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-bone-500 md:text-lg"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-2">
            {stats.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-void-400 bg-void-100 p-5"
              >
                <AnimatedCounter
                  value={s.value}
                  suffix={s.suffix}
                  className="block font-display text-3xl font-bold text-gradient"
                />
                <span className="mt-1 block text-sm text-bone-500">{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
