import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/sections/section-header";
import { communityContent } from "@/data/community";

export function CommunitySection() {
  return (
    <section id={communityContent.id} className="section">
      <div className="container">
        <SectionHeader intro={communityContent.intro} />
        <div className="card-grid four-columns">
          {communityContent.items.map(({ platform, icon: Icon, tagline, stat, bullets, cta, url }) => (
            <article className="card community-card" key={platform}>
              <span className="card-icon"><Icon size={20} /></span>
              <h3>{platform}</h3>
              <p className="community-tagline">{tagline}</p>
              {stat && <p className="community-stat">{stat}</p>}
              <ul className="bullet-list">{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              <a className="text-link" href={url} target="_blank" rel="noreferrer">{cta} <ArrowUpRight size={15} aria-hidden="true" /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
