"use client";

import { ChevronDown } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/sections/section-header";
import { experienceContent } from "@/data/experience";
import type { ExperienceItem } from "@/types/site";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 55%"]
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.2 });

  return (
    <section
      ref={sectionRef}
      id={experienceContent.id}
      className="relative px-4 py-28 sm:px-6 lg:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader intro={experienceContent.intro} />
        <div className="relative mt-14">
          <div className="absolute left-5 top-0 hidden h-full w-px overflow-hidden rounded-full bg-[rgba(34,211,238,.1)] md:block">
            <motion.div
              className="h-full w-full origin-top bg-gradient-to-b from-accent via-[rgba(251,191,36,.54)] to-transparent"
              style={{ scaleY }}
            />
          </div>
          <div className="grid gap-6 md:pl-14">
            {experienceContent.items.map((item, index) => (
              <ExperienceCard key={`${item.company}-${item.duration}`} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type ExperienceCardProps = {
  item: ExperienceItem;
  index: number;
};

function ExperienceCard({ item, index }: ExperienceCardProps) {
  const [isOpen, setIsOpen] = useState(index === 0);
  const contentId = `experience-achievements-${index}`;

  return (
    <Reveal delay={index * 0.08} className="relative">
      <span className="absolute -left-[2.75rem] top-8 hidden size-4 rounded-full border border-[rgba(34,211,238,.42)] bg-background shadow-[0_0_10px_rgba(34,211,238,0.16)] md:block" />
      <article className="group rounded-[2rem] border border-[rgba(34,211,238,0.16)] bg-white p-5 shadow-glass transition duration-300 hover:-translate-y-1 hover:border-[rgba(34,211,238,.26)] hover:shadow-[0_20px_44px_-18px_rgba(17,17,17,.16)] sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-medium text-accent">{item.company}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#0F172A]">{item.role}</h3>
          </div>
          <p className="w-fit rounded-full border border-[rgba(34,211,238,.14)] bg-[#F6F1E7] px-3 py-1 text-sm text-muted">
            {item.duration}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {item.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[rgba(34,211,238,.1)] bg-[#F6F1E7] px-3 py-1 text-xs font-medium text-[#0F172A]/72"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <ul className="grid gap-3">
            {item.contributions.map((contribution) => (
              <li key={contribution} className="flex gap-3 text-sm leading-6 text-muted">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                <span>{contribution}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-3xl border border-[rgba(34,211,238,.12)] bg-[#F6F1E7] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]/46">
              {experienceContent.labels.impact}
            </p>
            <p className="mt-3 text-sm leading-6 text-[#0F172A]/78">{item.impact}</p>
          </div>
        </div>

        <div className="mt-5 border-t border-[rgba(34,211,238,.1)] pt-4">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-4 rounded-2xl px-1 py-2 text-left text-sm font-semibold text-[#0F172A] transition hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-expanded={isOpen}
            aria-controls={contentId}
            onClick={() => setIsOpen((current) => !current)}
          >
            <span>{item.achievementsLabel}</span>
            <ChevronDown
              size={18}
              aria-hidden="true"
              className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
            />
          </button>
          <motion.div
            id={contentId}
            initial={false}
            animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <ul className="grid gap-2 pb-1 pt-3">
              {item.achievements.map((achievement) => (
                <li
                  key={achievement}
                  className="rounded-2xl border border-[rgba(34,211,238,.08)] bg-white px-4 py-3 text-sm leading-6 text-muted"
                >
                  {achievement}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </article>
    </Reveal>
  );
}
