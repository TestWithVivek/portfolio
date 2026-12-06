import { ArrowUp, Download } from "lucide-react";
import { communityContent } from "@/data/community";
import { navItems, resumePath, siteConfig, socialLinks } from "@/data/site";
import { withBasePath } from "@/lib/base-path";

export function Footer() {
  const socials = [
    ...socialLinks,
    ...communityContent.items.filter(({ platform }) => platform !== "LinkedIn")
      .map(({ platform, url, icon }) => ({ label: platform, href: url, icon }))
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <a href="#top" className="wordmark"><span className="monogram" aria-hidden="true">VV</span>{siteConfig.name}</a>
            <p>{siteConfig.role}</p>
            <a className="text-link" href={withBasePath(resumePath)} download><Download size={16} aria-hidden="true" /> Download Resume</a>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navItems.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="social-links" aria-label="Community and social links">
            {socials.map(({ label, href, icon: Icon }) => (
              <a className="icon-link" key={label} href={href} aria-label={label}
                target={label === "Email" ? undefined : "_blank"} rel={label === "Email" ? undefined : "noreferrer"}>
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {siteConfig.name}</p>
          <a href="#top" className="text-link">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
