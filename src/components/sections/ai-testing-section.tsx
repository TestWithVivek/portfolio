import { Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/sections/section-header";
import { aiTestingContent, aiTools } from "@/data/ai-testing";

export function AiTestingSection() {
  return (
    <section id={aiTestingContent.id} className="section section-alt">
      <div className="container ai-grid">
        <div>
          <SectionHeader intro={aiTestingContent.intro} />
          <ul className="tags" aria-label="AI coding assistants">
            {aiTools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
          <div className="ai-result">
            <Sparkles size={22} aria-hidden="true" />
            <div><strong>{aiTestingContent.result}</strong><p>Less regression and automation effort</p></div>
          </div>
        </div>
        <ul className="card ai-workflow">
          {aiTestingContent.workflow.map(({ title, text, icon: Icon }) => (
            <li key={title}>
              <span className="card-icon"><Icon size={19} aria-hidden="true" /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
