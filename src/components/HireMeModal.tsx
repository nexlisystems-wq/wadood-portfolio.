import { useState } from "react";
import type React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle2 } from "lucide-react";
import { serviceOptions, contact } from "@/data/portfolio";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function HireMeModal({ open, onClose }: Props) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const service = data.get("service");
    const message = data.get("message");

    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="hire-me-title"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="glass-strong relative w-full max-w-md rounded-3xl p-6 shadow-glow md:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              data-cursor-hover
              className="absolute right-4 top-4 rounded-full p-2 text-bone-500 hover:text-crimson"
            >
              <X size={20} />
            </button>

            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-8 text-center">
                <CheckCircle2 size={48} className="text-crimson" />
                <h3 className="font-display text-2xl font-semibold text-bone">
                  Message sent
                </h3>
                <p className="text-bone-500">
                  Thanks for reaching out — I'll reply within 24 hours. You can also
                  reach me directly at{" "}
                  <a href={`mailto:${contact.email}`} className="text-crimson underline">
                    {contact.email}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <>
                <h3 id="hire-me-title" className="font-display text-2xl font-semibold text-bone">
                  Let's work together
                </h3>
                <p className="mt-2 text-sm text-bone-500">
                  Tell me a bit about your project — I'll get back to you fast.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                  <div>
                    <label htmlFor="hm-name" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-bone-500">
                      Name
                    </label>
                    <input
                      id="hm-name"
                      name="name"
                      required
                      className="w-full rounded-xl border border-void-400 bg-void-200 px-4 py-3 text-sm text-bone outline-none focus:border-crimson"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="hm-email" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-bone-500">
                      Email
                    </label>
                    <input
                      id="hm-email"
                      name="email"
                      type="email"
                      required
                      className="w-full rounded-xl border border-void-400 bg-void-200 px-4 py-3 text-sm text-bone outline-none focus:border-crimson"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="hm-service" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-bone-500">
                      Service
                    </label>
                    <select
                      id="hm-service"
                      name="service"
                      className="w-full rounded-xl border border-void-400 bg-void-200 px-4 py-3 text-sm text-bone outline-none focus:border-crimson"
                    >
                      {serviceOptions.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="hm-message" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-bone-500">
                      Message
                    </label>
                    <textarea
                      id="hm-message"
                      name="message"
                      rows={3}
                      required
                      className="w-full resize-none rounded-xl border border-void-400 bg-void-200 px-4 py-3 text-sm text-bone outline-none focus:border-crimson"
                      placeholder="What are you looking to build?"
                    />
                  </div>

                  <button
                    type="submit"
                    data-cursor-hover
                    className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-crimson px-5 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
