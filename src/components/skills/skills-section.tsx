import { SectionHeader } from "@/components/sections/section-header";
import { skillsContent } from "@/data/skills";

export function SkillsSection() {
  return (
    <section id={skillsContent.id} className="section">
      <div className="container">
        <SectionHeader intro={skillsContent.intro} />
        <div className="card-grid three-columns">
          {skillsContent.categories.map(({ title, icon: Icon, skills }) => (
            <article key={title} className="card skill-card">
              <span className="card-icon"><Icon size={20} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <ul className="tags">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
