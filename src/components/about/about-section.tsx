import { SectionHeader } from "@/components/sections/section-header";
import { aboutContent } from "@/data/about";

export function AboutSection() {
  return (
    <section id={aboutContent.id} className="section">
      <div className="container section-split">
        <SectionHeader intro={aboutContent.intro} />
        <div className="card-grid two-columns">
          {aboutContent.blocks.map(({ title, body, icon: Icon }) => (
            <article className="card" key={title}>
              <span className="card-icon"><Icon size={20} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
