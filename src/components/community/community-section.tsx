import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/sections/section-header";
import { OrbitIllustration } from "@/components/ui/abstract-illustrations";
import { communityContent } from "@/data/community";
import type { CommunityCardItem } from "@/types/site";

export function CommunitySection() {
  return (
    <section id={communityContent.id} className="relative overflow-hidden px-4 py-28 sm:px-6 lg:py-40">
      <OrbitIllustration className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[28rem] w-[28rem] opacity-70" />
      <div className="mx-auto max-w-6xl">
        <SectionHeader intro={communityContent.intro} />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {communityContent.items.map((item, index) => (
            <CommunityCard key={item.platform} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

type CommunityCardProps = {
  item: CommunityCardItem;
  index: number;
};

function CommunityCard({ item, index }: CommunityCardProps) {
  const Icon = item.icon;
  const hasLink = item.url.length > 0;

  const content = (
    <>
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 size-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-10"
        style={{ background: item.brandColor }}
      />
      <div className="relative flex items-start justify-between gap-4">
        <span
          className="grid size-16 shrink-0 place-items-center rounded-3xl border text-[#0F172A] shadow-[0_8px_20px_-10px_rgba(17,17,17,.18)] transition duration-300 group-hover:scale-105"
          style={{
            borderColor: `${item.brandColor}42`,
            background: `${item.brandColor}1c`,
            color: item.brandColor
          }}
        >
          <Icon size={30} />
        </span>
        {item.stat ? (
          <span className="rounded-full border border-[rgba(251,191,36,.3)] bg-[rgba(251,191,36,.1)] px-3 py-1.5 text-xs font-semibold text-[var(--gold)]">
            {item.stat}
          </span>
        ) : null}
      </div>

      <div className="relative mt-6">
        <h3 className="font-display text-2xl font-semibold text-[#0F172A] sm:text-[1.7rem]">{item.platform}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{item.tagline}</p>
      </div>

      {item.bullets.length > 0 ? (
        <ul className="relative mt-6 grid gap-2.5">
          {item.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-sm leading-6 text-muted">
              <span
                className="mt-2 size-1.5 shrink-0 rounded-full"
                style={{ background: item.brandColor }}
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="relative mt-7 border-t border-[rgba(34,211,238,0.16)] pt-6">
        <span
          className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition duration-300 group-hover:-translate-y-0.5"
          style={{
            borderColor: `${item.brandColor}3d`,
            background: `${item.brandColor}14`,
            color: item.brandColor
          }}
        >
          {item.cta}
          {hasLink ? (
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          ) : null}
        </span>
      </div>
    </>
  );

  const className =
    "premium-card group relative block h-full overflow-hidden rounded-[2rem] p-7 sm:p-8";

  return (
    <Reveal delay={index * 0.05}>
      {hasLink ? (
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Visit ${item.platform} profile (opens in new tab)`}
          className={`${className} cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent`}
        >
          {content}
        </a>
      ) : (
        <div className={className}>{content}</div>
      )}
    </Reveal>
  );
}
