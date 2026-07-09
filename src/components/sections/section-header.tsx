import { Reveal } from "@/components/motion/reveal";
import type { SectionIntro } from "@/types/site";

type SectionHeaderProps = {
  intro: SectionIntro;
  align?: "left" | "center";
};

export function SectionHeader({ intro, align = "left" }: SectionHeaderProps) {
  const alignment = align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";

  return (
    <Reveal className={alignment}>
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.32em] text-accent">
        <span className="h-px w-6 bg-gradient-to-r from-accent to-transparent" aria-hidden="true" />
        {intro.eyebrow}
      </p>
      <h2 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.4rem]">
        {intro.title}
      </h2>
      <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">{intro.description}</p>
    </Reveal>
  );
}
