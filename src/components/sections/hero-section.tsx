import { BadgeCheck, Gauge, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { FlowIllustration } from "@/components/ui/abstract-illustrations";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { heroContent, socialLinks } from "@/data/site";
import { cn } from "@/lib/utils";

const qualitySignals = [
  { label: "Risk-led test strategy", icon: ShieldCheck },
  { label: "Automation with purpose", icon: Sparkles },
  { label: "Release confidence", icon: Gauge }
] as const;

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-screen overflow-hidden px-4 pb-24 pt-32 sm:px-6 lg:pt-40"
    >
      <div aria-hidden="true" className="aurora-grid absolute inset-0 -z-20 opacity-80" />
      <div
        aria-hidden="true"
        className="absolute -left-10 -top-10 -z-10 h-[24rem] w-[24rem] rounded-full bg-[rgba(99,102,241,.16)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-16 -z-10 h-[26rem] w-[min(76rem,94vw)] -translate-x-1/2 rounded-full bg-[rgba(8,145,178,.14)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute right-[6%] top-1/4 -z-10 h-80 w-80 rounded-full bg-[rgba(180,83,9,.13)] blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-16 bottom-0 -z-10 h-72 w-72 rounded-full bg-[rgba(99,102,241,.13)] blur-[110px]"
      />
      <FlowIllustration className="pointer-events-none absolute -right-16 bottom-0 -z-10 hidden h-[30rem] w-[30rem] opacity-70 lg:block" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-3xl">
          <Reveal>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[rgba(34,211,238,.18)] bg-white px-3.5 py-2 text-xs font-medium uppercase tracking-[0.22em] text-accent shadow-[inset_0_1px_0_rgba(34,211,238,.08)]">
              <BadgeCheck size={14} aria-hidden="true" />
              {heroContent.eyebrow}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="text-balance font-display text-5xl font-semibold leading-[0.98] tracking-tight text-[#0F172A] sm:text-6xl lg:text-[4.75rem]">
              {heroContent.headline}
            </h1>
          </Reveal>

          <Reveal delay={0.13}>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Core identity">
              {heroContent.badges.map((badge, index) => (
                <li key={badge}>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide transition duration-300",
                      index === 0
                        ? "border-[rgba(251,191,36,.4)] bg-[rgba(251,191,36,.12)] text-[var(--gold)]"
                        : "border-[rgba(34,211,238,.14)] bg-white text-[#0F172A]/72 hover:border-[rgba(103,232,249,.32)] hover:text-[#0F172A]"
                    )}
                  >
                    {badge}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-7 max-w-2xl text-balance text-xl leading-8 text-[#0F172A]/82 sm:text-2xl sm:leading-9">
              {heroContent.subheadline}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              {heroContent.summary}
            </p>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              {heroContent.actions.map((action) => (
                <MagneticButton key={action.href} href={action.href} variant={action.variant}>
                  {action.label}
                </MagneticButton>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap gap-3" aria-label="Social links">
              {socialLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
                    className="group inline-flex size-11 items-center justify-center rounded-full border border-[rgba(34,211,238,0.16)] bg-white text-muted shadow-[0_1px_2px_rgba(17,17,17,.04)] transition hover:-translate-y-0.5 hover:border-[rgba(34,211,238,.3)] hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    aria-label={link.label}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.18} className="relative">
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-5 sm:p-6">
            <div
              aria-hidden="true"
              className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(251,191,36,.58)] to-transparent"
            />
            <div className="rounded-[1.5rem] border border-[rgba(34,211,238,0.16)] bg-[#F6F1E7] p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-muted">Quality cockpit</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#0F172A]">
                    Release readiness
                  </h2>
                </div>
                <div className="rounded-full border border-[rgba(52,211,153,.28)] bg-[rgba(52,211,153,.1)] px-3 py-1 text-xs font-semibold text-[var(--success)]">
                  Live
                </div>
              </div>

              <div className="mt-8 grid gap-3">
                {qualitySignals.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="group flex items-center gap-4 rounded-2xl border border-[rgba(34,211,238,0.16)] bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[rgba(34,211,238,.24)]"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-[rgba(34,211,238,.12)] bg-[rgba(34,211,238,.08)] text-accent transition group-hover:scale-105">
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-medium text-[#0F172A]">{item.label}</p>
                        <p className="mt-1 text-sm text-muted">
                          Built for fast decisions and fewer release surprises.
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {heroContent.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-[rgba(34,211,238,0.16)] bg-white p-4 transition duration-300 hover:border-[rgba(34,211,238,.28)]"
                  >
                    <p className="font-display text-2xl font-semibold text-[var(--gold)] sm:text-3xl">
                      <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                    </p>
                    <p className="mt-2 text-xs leading-5 text-muted">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
