import type { LucideIcon } from "lucide-react";
import type { ReactElement } from "react";

export type SectionIntro = {
  eyebrow: string;
  title: string;
  description: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  duration: string;
  techStack: string[];
  contributions: string[];
  achievementsLabel: string;
  achievements: string[];
};

export type ExperienceContent = {
  id: string;
  intro: SectionIntro;
  items: ExperienceItem[];
};

export type ExpertiseItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ExpertiseContent = {
  id: string;
  intro: SectionIntro;
  items: ExpertiseItem[];
};

export type ProjectOverview = {
  name: string;
  tagline: string;
  platform: string;
  url: string;
  overview: string;
  highlights?: string[];
  role?: string;
};

export type ProjectItem = ProjectOverview & {
  problem: string;
  approach: string;
  testingStrategy: string[];
  automation: string[];
  challenges: string;
  results: string[];
  businessImpact: string;
  metrics: string[];
  tech: string[];
  timeline?: string[];
  lessonsLearned: string;
};

export type ProjectsContent = {
  id: string;
  intro: SectionIntro;
  items: Array<ProjectOverview | ProjectItem>;
};

export type CertificationItem = {
  title: string;
  issuer: string;
  date: string;
  instructor?: string;
  hours?: string;
  credentialUrl?: string;
  file: string;
};

export type CertificationsContent = {
  id: string;
  intro: SectionIntro;
  items: CertificationItem[];
};

export type CommunityCardItem = {
  platform: string;
  icon: (props: { size?: number; className?: string }) => ReactElement;
  tagline: string;
  stat?: string;
  bullets: string[];
  cta: string;
  url: string;
};

export type CommunityContent = {
  id: string;
  intro: SectionIntro;
  items: CommunityCardItem[];
};
