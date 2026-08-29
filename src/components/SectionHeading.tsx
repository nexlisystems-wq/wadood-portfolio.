import { motion } from "framer-motion";

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({ eyebrow, title, description, align = "left" }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={align === "center" ? "text-center mx-auto max-w-2xl" : ""}
    >
      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-crimson-400">
        <span className="h-px w-6 bg-crimson-500" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-semibold text-bone sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-xl text-bone-500 md:text-lg">{description}</p>
      )}
    </motion.div>
  );
}
