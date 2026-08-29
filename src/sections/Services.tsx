import { useRef, useState } from "react";
import type React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { services } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import type { Service } from "@/types/portfolio";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] ?? Icons.Sparkle;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -10, y: px * 10 });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
      className="card-tilt group relative overflow-hidden rounded-3xl border border-void-400 bg-void-100 p-7 transition-[border-color,box-shadow] duration-300 hover:border-crimson-500/50 hover:shadow-glow"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-crimson-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-crimson-500/10 text-crimson ring-1 ring-crimson-500/30">
        <Icon size={22} />
      </div>

      <h3 className="mt-5 font-display text-xl font-semibold text-bone">{service.title}</h3>
      <p className="mt-2.5 text-sm text-bone-500">{service.description}</p>

      <ul className="mt-5 space-y-2">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-xs text-bone-500">
            <span className="h-1 w-1 rounded-full bg-crimson" />
            {f}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative py-14 md:py-20">
      <div className="section-container">
        <SectionHeading
          eyebrow="What I Offer"
          title="Full-stack digital services under one roof"
          description="From first pixel to first click — design, development, and the marketing engine that drives traffic."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
