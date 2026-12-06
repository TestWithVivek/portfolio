import { BriefcaseBusiness, ChevronDown } from "lucide-react";
import { SectionHeader } from "@/components/sections/section-header";
import { experienceContent } from "@/data/experience";
import { qaStats } from "@/data/site";

export function ExperienceSection() {
  return (
    <section id={experienceContent.id} className="section section-alt">
      <div className="container">
        <SectionHeader intro={experienceContent.intro} />
        <ol className="timeline">
          {experienceContent.items.map((item) => (
            <li key={item.company}>
              <span className="timeline-marker"><BriefcaseBusiness size={19} aria-hidden="true" /></span>
              <article className="card experience-card">
                <div className="experience-header">
                  <div><h3>{item.role}</h3><p>{item.company}</p></div>
                  <span className="tag">{item.duration}</span>
                </div>
                <div className="experience-metrics">
                  <p><strong>60%</strong> shorter test execution time</p>
                  <p><strong>40%</strong> higher deployment frequency</p>
                  <p><strong>{qaStats.aiEffort}</strong> less regression and automation effort with AI assistance</p>
                </div>
                <ul className="bullet-list">
                  {item.contributions.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <ul className="tags" aria-label="Technology stack">
                  {item.techStack.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
                <details className="disclosure">
                  <summary>{item.achievementsLabel}<ChevronDown size={18} aria-hidden="true" /></summary>
                  <ul className="bullet-list">{item.achievements.map((point) => <li key={point}>{point}</li>)}</ul>
                </details>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
