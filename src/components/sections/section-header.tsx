import type { SectionIntro } from "@/types/site";

export function SectionHeader({ intro }: { intro: SectionIntro }) {
  return (
    <header className="section-heading">
      <p className="eyebrow">{intro.eyebrow}</p>
      <h2>{intro.title}</h2>
      {intro.description && <p className="section-description">{intro.description}</p>}
    </header>
  );
}
