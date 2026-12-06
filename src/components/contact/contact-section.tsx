import { ArrowUpRight, Download, MapPin, Phone } from "lucide-react";
import { SectionHeader } from "@/components/sections/section-header";
import { contactContent } from "@/data/contact";
import { resumePath, siteConfig, socialLinks } from "@/data/site";
import { withBasePath } from "@/lib/base-path";

const contactLinks = [
  ...socialLinks.filter(({ label }) => label === "Email"),
  { label: "Phone", href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`, value: siteConfig.phone, icon: Phone },
  ...socialLinks.filter(({ label }) => label !== "Email")
];

export function ContactSection() {
  return (
    <section id={contactContent.id} className="section">
      <div className="container">
        <div className="contact-panel">
          <div>
            <SectionHeader intro={contactContent.intro} />
            <div className="contact-location">
              <MapPin size={17} aria-hidden="true" />
              <span>{siteConfig.location}<small>{contactContent.availability}</small></span>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href={`mailto:${siteConfig.email}`}>
                Email Me <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="button" href={withBasePath(resumePath)} download>
                <Download size={17} aria-hidden="true" /> Download Resume
              </a>
            </div>
          </div>
          <ul className="contact-links">
            {contactLinks.map(({ icon: Icon, href, label, value }) => {
              const external = href.startsWith("https://");
              return (
                <li key={label}>
                  <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
                    <span className="card-icon"><Icon size={18} /></span>
                    <span><small>{label}</small><strong>{value}</strong></span>
                    <ArrowUpRight className="contact-arrow" size={18} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
