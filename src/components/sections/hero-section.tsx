import Image from "next/image";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { aboutContent } from "@/data/about";
import { heroContent, resumePath, siteConfig, socialLinks } from "@/data/site";
import { withBasePath } from "@/lib/base-path";

export function HeroSection() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{siteConfig.name} <span aria-hidden="true">/</span> {siteConfig.role}</p>
            <h1>{heroContent.headline} <em>{heroContent.headlineAccent}</em></h1>
            <p className="hero-description">{heroContent.description}</p>
            <ul className="tags hero-tags" aria-label="Specialties">
              {heroContent.badges.map((badge) => <li key={badge}>{badge}</li>)}
            </ul>
            <div className="hero-actions">
              <a className="button button-primary" href={withBasePath(resumePath)} download>
                <Download size={17} aria-hidden="true" /> Download Resume
              </a>
              <a className="button" href="#contact">Let’s Connect <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="social-links" aria-label="Social links">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a className="icon-link" href={href} aria-label={label} key={label}
                  target={label === "Email" ? undefined : "_blank"} rel={label === "Email" ? undefined : "noreferrer"}>
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>
          <figure className="profile-card">
            <div className="profile-image">
              <Image src={withBasePath(aboutContent.portrait.image)} alt={aboutContent.portrait.label}
                fill sizes="(max-width: 740px) calc(100vw - 40px), (max-width: 960px) 36vw, 396px" preload />
            </div>
            <figcaption>
              <div><strong>{siteConfig.name}</strong><p>{siteConfig.role} at RaftLabs</p></div>
              <span className="profile-location"><MapPin size={15} aria-hidden="true" /> {siteConfig.location}</span>
            </figcaption>
          </figure>
        </div>
        <dl className="metrics" aria-label="QA impact">
          {heroContent.metrics.map(({ value, label, detail }) => (
            <div className="metric" key={label}>
              <dt>{label}{detail && <span>{detail}</span>}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
