import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface Props {
  onClick: () => void;
}

export default function HireMeButton({ onClick }: Props) {
  return (
    <motion.button
      type="button"
      data-cursor-hover
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.6, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-6 right-5 z-[60] flex items-center gap-2 rounded-full bg-crimson px-5 py-3.5 text-sm font-semibold text-white shadow-glow-lg md:bottom-8 md:right-8"
      aria-label="Open hire me form"
    >
      <Sparkles size={16} className="animate-pulse-glow" />
      Hire Me
    </motion.button>
  );
}
