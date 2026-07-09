import { Award, Download, Eye, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/sections/section-header";
import { certificationsContent } from "@/data/certifications";
import { withBasePath } from "@/lib/base-path";
import type { CertificationItem } from "@/types/site";

export function CertificationsSection() {
  return (
    <section id={certificationsContent.id} className="relative px-4 py-28 sm:px-6 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionHeader intro={certificationsContent.intro} />
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {certificationsContent.items.map((item, index) => (
            <CertificationCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

type CertificationCardProps = {
  item: CertificationItem;
  index: number;
};

function CertificationCard({ item, index }: CertificationCardProps) {
  const fileHref = withBasePath(item.file);

  return (
    <Reveal delay={index * 0.05}>
      <article className="premium-card group h-full overflow-hidden rounded-[2rem]">
        <div className="relative h-56 overflow-hidden border-b border-[rgba(34,211,238,.14)] bg-[#F6F1E7]">
          <iframe
            src={`${fileHref}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            title={`${item.title} certificate preview`}
            aria-hidden="true"
            tabIndex={-1}
            className="pointer-events-none absolute inset-0 h-full w-full origin-top scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[rgba(17,17,17,.12)] to-transparent"
          />
          <a
            href={fileHref}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open full certificate: ${item.title}`}
            className="absolute inset-0 flex items-end justify-between bg-[rgba(241,245,249,0)] p-5 opacity-0 transition duration-300 hover:bg-[rgba(241,245,249,.72)] hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(34,211,238,0.16)] bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] shadow-[0_1px_2px_rgba(17,17,17,.06)]">
              <Eye size={15} aria-hidden="true" />
              View full certificate
            </span>
          </a>
          <span className="absolute left-5 top-5 grid size-11 place-items-center rounded-2xl border border-[rgba(251,191,36,.4)] bg-white text-[var(--gold)] shadow-[0_1px_2px_rgba(17,17,17,.06)]">
            <Award size={19} aria-hidden="true" />
          </span>
        </div>

        <div className="px-6 pb-5 pt-6 sm:px-7">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl font-semibold leading-6 text-[#0F172A] sm:text-[1.35rem]">
              {item.title}
            </h3>
            <span className="shrink-0 rounded-full border border-[rgba(34,211,238,.16)] bg-[#F6F1E7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#0F172A]/60">
              {item.issuer}
            </span>
          </div>
          <p className="mt-2 text-sm text-muted">
            Issued {item.date}
            {item.hours ? ` · ${item.hours}` : ""}
          </p>
          {item.instructor ? <p className="mt-1 text-xs text-[#0F172A]/50">{item.instructor}</p> : null}

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[rgba(34,211,238,.1)] pt-5">
            <a
              href={fileHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(34,211,238,.16)] bg-[rgba(34,211,238,.08)] px-4 py-2 text-sm font-medium text-[#0F172A] transition hover:border-[rgba(103,232,249,.4)] hover:bg-[rgba(103,232,249,.12)] hover:text-amber focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Eye size={15} aria-hidden="true" />
              View
            </a>
            <a
              href={fileHref}
              download
              className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(34,211,238,.14)] bg-[#F6F1E7] px-4 py-2 text-sm font-medium text-[#0F172A]/78 transition hover:border-[rgba(103,232,249,.32)] hover:text-amber focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Download size={15} aria-hidden="true" />
              Download
            </a>
            {item.credentialUrl ? (
              <a
                href={item.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-[#0F172A]/50 transition hover:text-accent"
              >
                <ExternalLink size={13} aria-hidden="true" />
                Verify
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
