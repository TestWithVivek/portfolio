import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/sections/section-header";
import { aboutContent } from "@/data/about";
import { withBasePath } from "@/lib/base-path";

export function AboutSection() {
  const hasPortrait = existsSync(join(process.cwd(), "public", aboutContent.portrait.image));

  return (
    <section id={aboutContent.id} className="relative px-4 py-28 sm:px-6 lg:py-40">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <Reveal className="relative order-2 lg:order-1">
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-4">
            <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-[rgba(34,211,238,.12)] bg-[radial-gradient(circle_at_50%_18%,rgba(251,191,36,0.1),transparent_24rem),linear-gradient(145deg,rgba(34,211,238,0.06),#F6F1E7)]">
              {hasPortrait ? (
                <Image
                  src={withBasePath(aboutContent.portrait.image)}
                  alt={aboutContent.portrait.label}
                  width={640}
                  height={800}
                  className="h-full w-full object-cover"
                  priority
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <div
                    aria-label={aboutContent.portrait.label}
                    className="grid size-32 place-items-center rounded-full border border-[rgba(34,211,238,.22)] bg-[#F6F1E7] font-display text-4xl font-semibold text-[var(--gold)] shadow-soft"
                  >
                    {aboutContent.portrait.initials}
                  </div>
                </div>
              )}
            </div>
            <div className="absolute left-7 top-7 rounded-full border border-[rgba(34,211,238,.18)] bg-[#F6F1E7] px-4 py-2 text-sm font-semibold text-[#0F172A] shadow-glass">
              {aboutContent.portrait.badge}
            </div>
            <div className="absolute bottom-7 right-7 max-w-64 rounded-3xl border border-[rgba(34,211,238,.16)] bg-white p-4 shadow-glass">
              <p className="font-display text-lg font-semibold text-[#0F172A]">
                {aboutContent.portrait.floatingTitle}
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">{aboutContent.portrait.floatingText}</p>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeader intro={aboutContent.intro} />
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {aboutContent.blocks.map((block, index) => (
              <Reveal key={block.title} delay={index * 0.06}>
                <article className="h-full rounded-3xl border border-[rgba(34,211,238,0.16)] bg-white p-5 shadow-[0_1px_2px_rgba(17,17,17,.04)] transition duration-300 hover:-translate-y-1 hover:border-[rgba(34,211,238,.24)] hover:shadow-[0_20px_44px_-18px_rgba(17,17,17,.16)]">
                  <h3 className="font-display text-xl font-semibold text-[#0F172A]">{block.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{block.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
