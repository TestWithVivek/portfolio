import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SectionHeader } from "@/components/sections/section-header";
import { projectsContent } from "@/data/projects";
import type { ProjectItem, ProjectOverview } from "@/types/site";

export function ProjectsSection() {
  return (
    <section id={projectsContent.id} className="section">
      <div className="container">
        <SectionHeader intro={projectsContent.intro} />
        <div className="card-grid two-columns project-grid">
          {projectsContent.items.map((item) => <CaseStudyCard key={item.name} item={item} />)}
        </div>
      </div>
    </section>
  );
}

function CaseStudyCard({ item }: { item: ProjectOverview | ProjectItem }) {
  const caseStudy = "approach" in item ? item : undefined;

  return (
    <article className="card project-card">
      <div className="project-header">
        <div>
          <p className="eyebrow">{item.platform}</p>
          <h3>{item.name}</h3>
          <p className="project-tagline">{item.tagline}</p>
        </div>
        <a className="icon-link" href={item.url} target="_blank" rel="noreferrer" aria-label={`Visit ${item.name}`}>
          <ArrowUpRight size={21} aria-hidden="true" />
        </a>
      </div>
      <p>{item.overview}</p>
      {item.highlights && (
        <ul className="tags" aria-label="Platform features">
          {item.highlights.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      )}
      {caseStudy && <CaseStudyDetails item={caseStudy} />}
    </article>
  );
}

function CaseStudyDetails({ item }: { item: ProjectItem }) {
  return (
    <>
      <ul className="project-metrics" aria-label="Project results">
        {item.metrics.map((metric) => <li key={metric}>{metric}</li>)}
      </ul>
      <ul className="tags" aria-label="Tools and standards">
        {item.tech.map((tech) => <li key={tech}>{tech}</li>)}
      </ul>
      <details className="disclosure">
        <summary>Testing approach & results <ChevronDown size={18} aria-hidden="true" /></summary>
        <div className="case-details">
          {item.role && <p className="tag">{item.role}</p>}
          <div><h4>Problem</h4><p>{item.problem}</p></div>
          <div><h4>Approach</h4><p>{item.approach}</p></div>
          <CaseList heading="Testing strategy" items={item.testingStrategy} />
          <CaseList heading="Automation & execution" items={item.automation} />
          <div><h4>Challenges</h4><p>{item.challenges}</p></div>
          <CaseList heading="Results" items={item.results} />
          <div><h4>Business impact</h4><p>{item.businessImpact}</p></div>
          {item.timeline && (
            <div><h4>Timeline</h4><ol className="tags">{item.timeline.map((step) => <li key={step}>{step}</li>)}</ol></div>
          )}
          <div><h4>Lessons learned</h4><p>{item.lessonsLearned}</p></div>
        </div>
      </details>
    </>
  );
}

function CaseList({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div>
      <h4>{heading}</h4>
      <ul className="bullet-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}
