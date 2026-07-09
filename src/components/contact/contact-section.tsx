import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/sections/section-header";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { contactContent } from "@/data/contact";
import { siteConfig, socialLinks } from "@/data/site";

const linkedIn = socialLinks.find((link) => link.label === "LinkedIn");
const gitHub = socialLinks.find((link) => link.label === "GitHub");

export function ContactSection() {
  return (
    <section id={contactContent.id} className="relative px-4 py-28 sm:px-6 lg:py-40">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <SectionHeader intro={contactContent.intro} />
          <Reveal delay={0.08}>
            <p className="mt-8 max-w-xl text-base leading-8 text-muted">{contactContent.blurb}</p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 text-sm text-[#0F172A]/50">{contactContent.availability}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <MagneticButton href={`mailto:${siteConfig.email}`} variant="primary">
                Email me
              </MagneticButton>
              {linkedIn ? (
                <MagneticButton href={linkedIn.href} variant="secondary">
                  Connect on LinkedIn
                </MagneticButton>
              ) : null}
            </div>
          </Reveal>
        </div>

        <div className="lg:sticky lg:top-28">
          <Reveal delay={0.1}>
            <div className="premium-card relative overflow-hidden rounded-[2rem] p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(251,191,36,.6)] to-transparent"
              />
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[rgba(251,191,36,.34)] bg-[rgba(251,191,36,.1)] font-display text-base font-semibold text-[var(--gold)] shadow-[0_0_24px_rgba(251,191,36,.16)]">
                    VV
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold text-[#0F172A]">{siteConfig.name}</p>
                    <p className="text-xs text-[#0F172A]/50">QA Engineer</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(52,211,153,.28)] bg-[rgba(52,211,153,.1)] px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-[var(--success)]">
                  <span className="size-1.5 rounded-full bg-[var(--success)]" aria-hidden="true" />
                  Open to work
                </span>
              </div>

              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]/46">
                Direct contact
              </p>
              <div className="mt-4 grid gap-3">
                <ContactRow icon={<Phone size={17} aria-hidden="true" />} label="Phone" value={siteConfig.phone} href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} />
                <ContactRow icon={<Mail size={17} aria-hidden="true" />} label="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
                <ContactRow icon={<MapPin size={17} aria-hidden="true" />} label="Location" value={siteConfig.location} />
                {linkedIn ? (
                  <ContactRow
                    icon={<LinkedInIcon size={17} className="text-[#0A66C2]" />}
                    label="LinkedIn"
                    value="vivek-vardhan-27j"
                    href={linkedIn.href}
                    external
                  />
                ) : null}
                {gitHub ? (
                  <ContactRow
                    icon={<GitHubIcon size={17} />}
                    label="GitHub"
                    value="TestWithVivek"
                    href={gitHub.href}
                    external
                  />
                ) : null}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

type ContactRowProps = {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

function ContactRow({ icon, label, value, href, external }: ContactRowProps) {
  const inner = (
    <>
      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[rgba(34,211,238,.14)] bg-[rgba(34,211,238,.07)] text-accent">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-[#0F172A]/46">{label}</p>
        <p className="truncate text-sm font-medium text-[#0F172A]">{value}</p>
      </div>
    </>
  );

  const className =
    "flex items-center gap-3 rounded-2xl border border-[rgba(34,211,238,0.16)] bg-[#F6F1E7] p-3 transition hover:border-[rgba(34,211,238,.3)]";

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className={`${className} focus:outline-none focus-visible:ring-2 focus-visible:ring-accent`}
      >
        {inner}
      </a>
    );
  }

  return <div className={className}>{inner}</div>;
}
