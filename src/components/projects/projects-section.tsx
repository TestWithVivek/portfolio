import { ArrowRight, ArrowUpRight, Lightbulb } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/sections/section-header";
import { MeshIllustration } from "@/components/ui/abstract-illustrations";
import { projectsContent } from "@/data/projects";
import type { ProjectItem } from "@/types/site";

export function ProjectsSection() {
  return (
    <section id={projectsContent.id} className="relative overflow-hidden px-4 py-28 sm:px-6 lg:py-40">
      <MeshIllustration className="pointer-events-none absolute left-1/2 top-0 -z-10 h-64 w-[60rem] -translate-x-1/2 opacity-50" />
      <div className="mx-auto max-w-6xl">
        <SectionHeader intro={projectsContent.intro} />
        <div className="mt-14 grid gap-6">
          {projectsContent.items.map((item, index) => (
            <CaseStudyCard key={item.name} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

type CaseStudyCardProps = {
  item: ProjectItem;
  index: number;
};

function CaseStudyCard({ item, index }: CaseStudyCardProps) {
  return (
    <Reveal delay={index * 0.05}>
      <article className="premium-card relative overflow-hidden rounded-[2.25rem] p-6 sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-70"
          style={{
            background: item.featured
              ? "radial-gradient(circle at 6% 0%, rgba(251,191,36,0.12), transparent 30rem)"
              : "radial-gradient(circle at 6% 0%, rgba(34,211,238,0.08), transparent 28rem)"
          }}
        />
        <div className="relative">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-5 border-b border-[rgba(34,211,238,0.16)] pb-7">
            <div>
              {item.featured ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(251,191,36,.32)] bg-[rgba(251,191,36,.1)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
                  Flagship case study
                </span>
              ) : (
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F172A]/40">
                  Case study {String(index + 1).padStart(2, "0")}
                </span>
              )}
              <h3 className="mt-4 font-display text-3xl font-semibold text-[#0F172A] sm:text-4xl">
                {item.name}
              </h3>
              <p className="mt-2 text-base text-muted">{item.tagline}</p>
              <p className="mt-1 text-sm text-[#0F172A]/45">
                {item.platform}
                {item.role ? ` · ${item.role}` : ""}
              </p>
            </div>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(34,211,238,.16)] bg-[#F6F1E7] px-4 py-2 text-sm font-medium text-[#0F172A] transition hover:border-[rgba(103,232,249,.4)] hover:text-amber focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Visit site
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          {/* Overview */}
          <div className="mt-7 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]/46">Overview</p>
            <p className="mt-3 text-base leading-7 text-[#0F172A]/78">{item.overview}</p>
          </div>

          {/* Body: narrative left, results right */}
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="grid gap-6">
              <CaseStudyBlock label="Problem">
                <p className="text-sm leading-6 text-muted">{item.problem}</p>
              </CaseStudyBlock>

              <CaseStudyBlock label="Approach">
                <p className="text-sm leading-6 text-muted">{item.approach}</p>
              </CaseStudyBlock>

              <CaseStudyBlock label="Testing strategy">
                <ul className="grid gap-2">
                  {item.testingStrategy.map((point) => (
                    <BulletRow key={point} text={point} />
                  ))}
                </ul>
              </CaseStudyBlock>

              <CaseStudyBlock label="Automation">
                <ul className="grid gap-2">
                  {item.automation.map((point) => (
                    <BulletRow key={point} text={point} />
                  ))}
                </ul>
              </CaseStudyBlock>

              <CaseStudyBlock label="Challenges">
                <p className="text-sm leading-6 text-muted">{item.challenges}</p>
              </CaseStudyBlock>
            </div>

            <div className="grid gap-6">
              <div className="rounded-3xl border border-[rgba(34,211,238,0.16)] bg-[#F6F1E7] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]/46">Metrics</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {item.metrics.map((metric) => (
                    <div
                      key={metric}
                      className="rounded-2xl border border-[rgba(251,191,36,.18)] bg-[rgba(251,191,36,.06)] px-4 py-3"
                    >
                      <p className="font-display text-lg font-semibold text-[var(--gold)]">{metric}</p>
                    </div>
                  ))}
                </div>
              </div>

              <CaseStudyBlock label="Results">
                <ul className="grid gap-2">
                  {item.results.map((point) => (
                    <BulletRow key={point} text={point} />
                  ))}
                </ul>
              </CaseStudyBlock>

              <CaseStudyBlock label="Business impact">
                <p className="text-sm leading-6 text-muted">{item.businessImpact}</p>
              </CaseStudyBlock>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]/46">Tech stack</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[rgba(34,211,238,0.16)] bg-[#F6F1E7] px-3 py-1 text-xs font-medium text-[#0F172A]/72"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          {item.timeline ? (
            <div className="mt-8 rounded-3xl border border-[rgba(34,211,238,0.16)] bg-[#F6F1E7] p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]/46">Timeline</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {item.timeline.map((step, stepIndex) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-full border border-[rgba(34,211,238,.14)] bg-[rgba(34,211,238,.06)] px-3 py-1.5 text-xs font-medium text-[#0F172A]/82">
                      {step}
                    </span>
                    {stepIndex < item.timeline!.length - 1 ? (
                      <ArrowRight size={14} aria-hidden="true" className="text-accent/60" />
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Lessons learned */}
          <div className="mt-6 flex gap-4 rounded-3xl border border-[rgba(251,191,36,.18)] bg-[rgba(251,191,36,.05)] p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl border border-[rgba(251,191,36,.3)] bg-[rgba(251,191,36,.12)] text-[var(--gold)]">
              <Lightbulb size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold)]">
                Lessons learned
              </p>
              <p className="mt-2 text-sm leading-6 text-[#0F172A]/80">{item.lessonsLearned}</p>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function CaseStudyBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]/46">{label}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function BulletRow({ text }: { text: string }) {
  return (
    <li className="flex gap-3 text-sm leading-6 text-muted">
      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
      <span>{text}</span>
    </li>
  );
}
