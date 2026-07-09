import { ArrowUp, FileText, Mail } from "lucide-react";
import type { ComponentType, CSSProperties } from "react";
import Link from "next/link";
import { GitHubIcon, LinkedInIcon, TopmateIcon, UdemyIcon, YouTubeIcon } from "@/components/ui/brand-icons";
import { communityContent } from "@/data/community";
import { navItems, siteConfig, socialLinks } from "@/data/site";
import { withBasePath } from "@/lib/base-path";

const brandIconMap = {
  LinkedIn: LinkedInIcon,
  YouTube: YouTubeIcon,
  Topmate: TopmateIcon,
  Udemy: UdemyIcon
} as const;

type FooterSocialLink = {
  label: string;
  href: string;
  Icon: ComponentType<{ size?: number; className?: string }>;
  color: string;
};

export function Footer() {
  const year = new Date().getFullYear();
  const gitHub = socialLinks.find((link) => link.label === "GitHub");

  const socials: FooterSocialLink[] = [
    ...communityContent.items
      .filter((item) => item.url)
      .map((item) => ({
        label: item.platform,
        href: item.url,
        Icon: brandIconMap[item.platform as keyof typeof brandIconMap] ?? LinkedInIcon,
        color: item.brandColor
      })),
    ...(gitHub ? [{ label: "GitHub", href: gitHub.href, Icon: GitHubIcon, color: "#0F172A" }] : []),
    { label: "Email", href: `mailto:${siteConfig.email}`, Icon: Mail, color: "#0891B2" }
  ];

  return (
    <footer className="relative border-t border-[rgba(34,211,238,0.16)] bg-[#F6F1E7] px-4 pb-8 pt-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr]">
          <div>
            <Link href="#top" className="group inline-flex items-center gap-3" aria-label={`${siteConfig.name} home`}>
              <span className="grid size-10 place-items-center rounded-full border border-[rgba(34,211,238,.22)] bg-[rgba(34,211,238,.09)] font-display text-sm font-semibold text-accent shadow-soft transition group-hover:border-[rgba(103,232,249,.4)] group-hover:text-amber">
                V
              </span>
              <span className="font-display text-base font-semibold text-[#0F172A]">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              QA Engineer building dependable automation for web, mobile, and AI-powered products.
            </p>
            <a
              href={withBasePath("/resume/Vivek-Vardhan-Resume.pdf")}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[rgba(34,211,238,.16)] bg-[rgba(34,211,238,.08)] px-4 py-2 text-sm font-medium text-[#0F172A] transition hover:border-[rgba(103,232,249,.4)] hover:text-amber focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FileText size={15} aria-hidden="true" />
              Download resume
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]/46">Quick links</p>
            <ul className="mt-4 grid gap-2.5">
              {navItems
                .filter((item) => item.href.startsWith("#"))
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition hover:text-amber focus:outline-none focus-visible:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]/46">Connect</p>
            <ul className="mt-4 grid gap-2.5">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm text-muted transition hover:text-amber focus:outline-none focus-visible:underline"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="text-sm text-muted transition hover:text-amber focus:outline-none focus-visible:underline"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="text-sm text-muted">{siteConfig.location}</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]/46">Social</p>
            <div className="mt-4 flex flex-wrap gap-2.5" aria-label="Social links">
              {socials.map(({ label, href, Icon, color }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                  aria-label={label}
                  style={{ "--hover-color": color } as CSSProperties}
                  className="group grid size-10 place-items-center rounded-full border border-[rgba(34,211,238,0.16)] bg-white text-muted transition hover:-translate-y-0.5 hover:border-[rgba(103,232,249,.34)] hover:text-[var(--hover-color)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Icon size={16} className="transition duration-300 group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[rgba(34,211,238,0.16)] pt-6 sm:flex-row">
          <p className="text-xs text-[#0F172A]/40">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F172A]/50 transition hover:text-amber focus:outline-none focus-visible:underline"
          >
            Back to top
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
