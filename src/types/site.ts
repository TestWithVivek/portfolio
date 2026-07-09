import type { LucideIcon } from "lucide-react";
import type { ReactElement } from "react";

export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type HeroMetric = {
  value: number;
  suffix: string;
  label: string;
};

export type HeroAction = {
  label: string;
  href: string;
  variant: "primary" | "secondary";
};

export type HeroContent = {
  eyebrow: string;
  headline: string;
  badges: string[];
  subheadline: string;
  summary: string;
  actions: HeroAction[];
  metrics: HeroMetric[];
};

export type SectionIntro = {
  eyebrow: string;
  title: string;
  description: string;
};

export type AboutContent = {
  id: string;
  intro: SectionIntro;
  portrait: {
    image: string;
    initials: string;
    label: string;
    badge: string;
    floatingTitle: string;
    floatingText: string;
  };
  blocks: Array<{
    title: string;
    body: string;
  }>;
};

export type ExperienceItem = {
  company: string;
  role: string;
  duration: string;
  techStack: string[];
  contributions: string[];
  impact: string;
  achievementsLabel: string;
  achievements: string[];
};

export type ExperienceContent = {
  id: string;
  intro: SectionIntro;
  labels: {
    impact: string;
  };
  items: ExperienceItem[];
};

export type SkillItem = {
  name: string;
  level: string;
  score: number;
  icon: LucideIcon;
};

export type SkillCategory = {
  title: string;
  description: string;
  icon: LucideIcon;
  skills: SkillItem[];
};

export type SkillsContent = {
  id: string;
  intro: SectionIntro;
  categories: SkillCategory[];
};

export type ExpertiseItem = {
  title: string;
  description: string;
  indicator: string;
  icon: LucideIcon;
};

export type ExpertiseContent = {
  id: string;
  intro: SectionIntro;
  items: ExpertiseItem[];
};

export type ProjectItem = {
  name: string;
  tagline: string;
  platform: string;
  url: string;
  overview: string;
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
  featured?: boolean;
  role?: string;
};

export type ProjectsContent = {
  id: string;
  intro: SectionIntro;
  items: ProjectItem[];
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

export type BrandIconComponent = (props: { size?: number; className?: string }) => ReactElement;

export type CommunityCardItem = {
  platform: string;
  icon: BrandIconComponent;
  tagline: string;
  stat?: string;
  bullets: string[];
  cta: string;
  url: string;
  brandColor: string;
};

export type CommunityContent = {
  id: string;
  intro: SectionIntro;
  items: CommunityCardItem[];
};

export type ContactContent = {
  id: string;
  intro: SectionIntro;
  blurb: string;
  availability: string;
};
