import { ChevronDown } from "lucide-react";
import { SectionHeader } from "@/components/sections/section-header";
import { expertiseContent } from "@/data/expertise";

export function ExpertiseSection() {
  return (
    <section id={expertiseContent.id} className="section section-alt">
      <div className="container">
        <SectionHeader intro={expertiseContent.intro} />
        <details className="card disclosure expertise-disclosure">
          <summary>Explore testing and release practices <ChevronDown size={18} aria-hidden="true" /></summary>
          <div className="card-grid three-columns">
            {expertiseContent.items.map(({ title, description, icon: Icon }) => (
              <article className="card" key={title}>
                <span className="card-icon"><Icon size={19} aria-hidden="true" /></span>
                <h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
