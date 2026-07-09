"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/sections/section-header";
import { skillsContent } from "@/data/skills";
import type { SkillCategory, SkillItem } from "@/types/site";

export function SkillsSection() {
  return (
    <section id={skillsContent.id} className="relative px-4 py-28 sm:px-6 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionHeader intro={skillsContent.intro} align="center" />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skillsContent.categories.map((category, index) => (
            <SkillCategoryCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

type SkillCategoryCardProps = {
  category: SkillCategory;
  index: number;
};

function SkillCategoryCard({ category, index }: SkillCategoryCardProps) {
  const Icon = category.icon;

  return (
    <Reveal delay={index * 0.04}>
      <article className="group h-full rounded-[2rem] border border-[rgba(34,211,238,0.16)] bg-white p-5 shadow-glass transition duration-300 hover:-translate-y-1 hover:border-[rgba(34,211,238,.26)] hover:shadow-[0_20px_44px_-18px_rgba(17,17,17,.16)]">
        <div className="flex items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[rgba(34,211,238,.14)] bg-[rgba(34,211,238,.08)] text-accent transition group-hover:scale-105">
            <Icon size={20} aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-xl font-semibold text-[#0F172A]">{category.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{category.description}</p>
          </div>
        </div>
        <div className="mt-6 grid gap-3">
          {category.skills.map((skill) => (
            <SkillPill key={skill.name} skill={skill} />
          ))}
        </div>
      </article>
    </Reveal>
  );
}

type SkillPillProps = {
  skill: SkillItem;
};

function SkillPill({ skill }: SkillPillProps) {
  const Icon = skill.icon;
  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (skill.score / 100) * circumference;

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[rgba(34,211,238,.08)] bg-[#F6F1E7] p-3 transition hover:border-[rgba(103,232,249,.18)] hover:bg-[rgba(103,232,249,.055)]">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[rgba(34,211,238,.07)] text-accent">
        <Icon size={17} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-[#0F172A]">{skill.name}</p>
        <p className="mt-1 text-xs text-muted">{skill.level}</p>
      </div>
      <svg className="size-10 shrink-0 -rotate-90" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r={radius} fill="none" stroke="rgba(34,211,238,0.12)" strokeWidth="3" />
        <motion.circle
          cx="20"
          cy="20"
          r={radius}
          fill="none"
          stroke="rgba(251,191,36,0.92)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
