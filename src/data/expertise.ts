import {
  Accessibility,
  Bot,
  Bug,
  CircleCheckBig,
  Cpu,
  FlaskConical,
  Globe,
  MonitorSmartphone,
  SearchCheck,
  ShieldCheck,
  Smartphone,
  TestTube2,
  Workflow,
  Zap
} from "lucide-react";
import type { ExpertiseContent } from "@/types/site";

export const expertiseContent: ExpertiseContent = {
  id: "qa-expertise",
  intro: {
    eyebrow: "QA Expertise",
    title: "Coverage across the full product surface.",
    description:
      "Focused expertise areas that help teams understand risk before users ever feel it."
  },
  items: [
    {
      title: "Automation Testing",
      description: "Reliable UI and workflow checks for repeated release coverage.",
      indicator: "Advanced",
      icon: Bot
    },
    {
      title: "Manual Testing",
      description: "Exploratory, scenario-led validation grounded in real user behavior.",
      indicator: "Expert",
      icon: SearchCheck
    },
    {
      title: "API Testing",
      description: "Request, response, contract, auth, and negative-path validation.",
      indicator: "Advanced",
      icon: TestTube2
    },
    {
      title: "Cross Browser Testing",
      description: "Visual and functional consistency across major browser engines.",
      indicator: "Strong",
      icon: Globe
    },
    {
      title: "Regression",
      description: "Risk-led regression packs that protect core journeys efficiently.",
      indicator: "Advanced",
      icon: Workflow
    },
    {
      title: "Smoke",
      description: "Fast health checks for release, deployment, and environment readiness.",
      indicator: "Advanced",
      icon: Zap
    },
    {
      title: "Sanity",
      description: "Focused validation after fixes, builds, and feature-level changes.",
      indicator: "Advanced",
      icon: CircleCheckBig
    },
    {
      title: "Mobile Testing",
      description: "Responsive, touch, browser, and device-specific behavior checks.",
      indicator: "Strong",
      icon: Smartphone
    },
    {
      title: "Accessibility",
      description: "Keyboard, semantics, contrast, and assistive technology awareness.",
      indicator: "Growing",
      icon: Accessibility
    },
    {
      title: "AI Testing",
      description: "Evaluation thinking for AI-assisted workflows, prompts, and outputs.",
      indicator: "Emerging",
      icon: Cpu
    },
    {
      title: "Framework Development",
      description: "Reusable test architecture for readable, scalable automation suites.",
      indicator: "Strong",
      icon: FlaskConical
    },
    {
      title: "Defect Analysis",
      description: "Clear severity, reproduction evidence, logs, screenshots, and impact.",
      indicator: "Expert",
      icon: Bug
    },
    {
      title: "Release Risk",
      description: "Practical go-live signals based on coverage, blockers, and confidence.",
      indicator: "Advanced",
      icon: ShieldCheck
    },
    {
      title: "Device Coverage",
      description: "Coverage planning across viewport, OS, browser, and interaction modes.",
      indicator: "Strong",
      icon: MonitorSmartphone
    }
  ]
};
