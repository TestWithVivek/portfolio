"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/sections/section-header";
import { expertiseContent } from "@/data/expertise";
import type { ExpertiseItem } from "@/types/site";

export function ExpertiseSection() {
  return (
    <section id={expertiseContent.id} className="relative px-4 py-28 sm:px-6 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionHeader intro={expertiseContent.intro} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertiseContent.items.map((item, index) => (
            <ExpertiseCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

type ExpertiseCardProps = {
  item: ExpertiseItem;
  index: number;
};

function ExpertiseCard({ item, index }: ExpertiseCardProps) {
  const Icon = item.icon;

  return (
    <Reveal delay={index * 0.035}>
      <motion.article
        whileHover={{ y: -5 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="group relative h-full overflow-hidden rounded-[2rem] border border-[rgba(34,211,238,0.16)] bg-white p-5 shadow-glass transition-colors duration-300 hover:border-[rgba(34,211,238,.28)]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle at 30% 0%, rgba(34,211,238,0.11), transparent 18rem)"
          }}
        />
        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <motion.span
              whileHover={{ rotate: 4, scale: 1.06 }}
              className="grid size-12 place-items-center rounded-2xl border border-[rgba(34,211,238,.14)] bg-[rgba(34,211,238,.08)] text-accent"
            >
              <Icon size={20} aria-hidden="true" />
            </motion.span>
            <span className="rounded-full border border-[rgba(34,211,238,.12)] bg-[#F6F1E7] px-3 py-1 text-xs font-semibold text-[var(--gold)]">
              {item.indicator}
            </span>
          </div>
          <h3 className="mt-6 font-display text-xl font-semibold text-[#0F172A]">{item.title}</h3>
          <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
        </div>
      </motion.article>
    </Reveal>
  );
}
