import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personal } from "@/data/portfolio";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1400;
    let raf: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void"
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          role="status"
          aria-live="polite"
          aria-label="Loading site"
        >
          <div className="relative">
            <motion.span
              className="font-display text-2xl md:text-3xl tracking-[0.3em] text-bone"
              initial={{ opacity: 0.4 }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              {personal.firstName.toUpperCase()}
            </motion.span>
          </div>
          <div className="mt-8 h-[2px] w-48 overflow-hidden rounded-full bg-void-300">
            <motion.div
              className="h-full bg-gradient-to-r from-crimson-700 via-crimson to-white shadow-glow"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="mt-4 font-mono text-xs text-bone-500">{progress}%</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
