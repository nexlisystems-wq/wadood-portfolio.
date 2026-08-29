import { useState } from "react";
import type React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github, MessageCircle, Twitter, Instagram, Facebook, Send, CheckCircle2 } from "lucide-react";
import { contact, serviceOptions, budgetOptions, socialLinks } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const iconMap = { Mail, Phone, MapPin, Linkedin, Github, MessageCircle, Twitter, Instagram, Facebook };

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const phone = data.get("phone");
    const service = data.get("service");
    const budget = data.get("budget");
    const message = data.get("message");

    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "—"}\nService: ${service}\nBudget: ${budget}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-14 md:py-20">
      <div className="section-container grid gap-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's build something worth launching"
            description="Tell me about your project and I'll get back to you within 24 hours."
          />

          <div className="mt-10 space-y-4">
            <a href={`mailto:${contact.email}`} data-cursor-hover className="flex items-center gap-3 text-bone-500 hover:text-bone">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-void-200 text-crimson">
                <Mail size={17} />
              </span>
              {contact.email}
            </a>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer" data-cursor-hover className="flex items-center gap-3 text-bone-500 hover:text-bone">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-void-200 text-crimson">
                <Phone size={17} />
              </span>
              {contact.phone}
            </a>
            <div className="flex items-center gap-3 text-bone-500">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-void-200 text-crimson">
                <MapPin size={17} />
              </span>
              {contact.location}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {socialLinks.map((s) => {
              const Icon = iconMap[s.icon as keyof typeof iconMap] ?? Mail;
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target={s.url.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  data-cursor-hover
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-void-400 text-bone-500 transition-colors hover:border-crimson hover:text-crimson"
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-6 md:p-8"
        >
          {submitted ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <CheckCircle2 size={48} className="text-crimson" />
              <h3 className="font-display text-2xl font-semibold text-bone">Message sent</h3>
              <p className="text-bone-500">Thanks for reaching out — I'll be in touch soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-bone-500">
                  Name
                </label>
                <input
                  id="c-name"
                  name="name"
                  required
                  className="w-full rounded-xl border border-void-400 bg-void-200 px-4 py-3 text-sm text-bone outline-none focus:border-crimson"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-bone-500">
                  Email
                </label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-xl border border-void-400 bg-void-200 px-4 py-3 text-sm text-bone outline-none focus:border-crimson"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="c-phone" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-bone-500">
                  Phone
                </label>
                <input
                  id="c-phone"
                  name="phone"
                  className="w-full rounded-xl border border-void-400 bg-void-200 px-4 py-3 text-sm text-bone outline-none focus:border-crimson"
                  placeholder="Optional"
                />
              </div>
              <div>
                <label htmlFor="c-service" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-bone-500">
                  Service
                </label>
                <select
                  id="c-service"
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
              <div className="sm:col-span-2">
                <label htmlFor="c-budget" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-bone-500">
                  Budget
                </label>
                <select
                  id="c-budget"
                  name="budget"
                  className="w-full rounded-xl border border-void-400 bg-void-200 px-4 py-3 text-sm text-bone outline-none focus:border-crimson"
                >
                  {budgetOptions.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-message" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-bone-500">
                  Message
                </label>
                <textarea
                  id="c-message"
                  name="message"
                  rows={4}
                  required
                  className="w-full resize-none rounded-xl border border-void-400 bg-void-200 px-4 py-3 text-sm text-bone outline-none focus:border-crimson"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                data-cursor-hover
                className="flex items-center justify-center gap-2 rounded-xl bg-crimson px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.02] sm:col-span-2"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
