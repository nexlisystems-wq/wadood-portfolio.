import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { experience, education } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative py-14 md:py-20">
      <div className="section-container">
        <SectionHeading
          eyebrow="Resume"
          title="Experience & Education"
          description="A quick look at where I've worked and what I studied."
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Work experience timeline */}
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center gap-2 text-bone">
              <Briefcase size={18} className="text-crimson-400" />
              <h3 className="font-display text-lg font-semibold">Work Experience</h3>
            </div>

            <div className="relative space-y-8 border-l border-void-400 pl-6">
              {experience.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="relative"
                >
                  <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-crimson-500 bg-void" />
                  <h4 className="font-display text-base font-semibold text-bone">
                    {job.role}
                  </h4>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-bone-500">
                    <span>{job.company}</span>
                    <span className="text-crimson-400">•</span>
                    <span>{job.duration}</span>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {job.points.map((p, idx) => (
                      <li
                        key={idx}
                        className="flex gap-2 text-sm leading-relaxed text-bone-500"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-crimson-400" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="mb-6 flex items-center gap-2 text-bone">
              <GraduationCap size={18} className="text-crimson-400" />
              <h3 className="font-display text-lg font-semibold">Education</h3>
            </div>

            <div className="space-y-4">
              {education.map((ed, i) => (
                <motion.div
                  key={ed.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="rounded-2xl border border-void-400 bg-void-100 p-5"
                >
                  <h4 className="font-display text-sm font-semibold text-bone">
                    {ed.degree}
                    {ed.field && (
                      <span className="text-bone-500"> — {ed.field}</span>
                    )}
                  </h4>
                  <p className="mt-1 text-sm text-bone-500">{ed.institution}</p>
                  <p className="mt-1 font-mono text-xs text-crimson-400">
                    {ed.duration}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
