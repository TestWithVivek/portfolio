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
    title: "How I test for release readiness.",
    description:
      "Explore the testing practices I use to evaluate coverage and release risk."
  },
  items: [
    {
      title: "Automation Testing",
      description: "Reliable UI and workflow checks for repeated release coverage.",
      icon: Bot
    },
    {
      title: "Manual Testing",
      description: "Exploratory, scenario-led validation grounded in real user behavior.",
      icon: SearchCheck
    },
    {
      title: "API Testing",
      description: "Request, response, contract, auth, and negative-path validation.",
      icon: TestTube2
    },
    {
      title: "Cross Browser Testing",
      description: "Visual and functional consistency across major browser engines.",
      icon: Globe
    },
    {
      title: "Regression",
      description: "Risk-led regression packs that protect core journeys efficiently.",
      icon: Workflow
    },
    {
      title: "Smoke",
      description: "Fast health checks for release, deployment, and environment readiness.",
      icon: Zap
    },
    {
      title: "Sanity",
      description: "Focused validation after fixes, builds, and feature-level changes.",
      icon: CircleCheckBig
    },
    {
      title: "Mobile Testing",
      description: "Responsive, touch, browser, and device-specific behavior checks.",
      icon: Smartphone
    },
    {
      title: "Accessibility",
      description: "Keyboard, semantics, contrast, and assistive technology awareness.",
      icon: Accessibility
    },
    {
      title: "AI Testing",
      description: "Evaluation thinking for AI-assisted workflows, prompts, and outputs.",
      icon: Cpu
    },
    {
      title: "Framework Development",
      description: "Reusable test architecture for readable, scalable automation suites.",
      icon: FlaskConical
    },
    {
      title: "Defect Analysis",
      description: "Clear severity, reproduction evidence, logs, screenshots, and impact.",
      icon: Bug
    },
    {
      title: "Release Risk",
      description: "Practical go-live signals based on coverage, blockers, and confidence.",
      icon: ShieldCheck
    },
    {
      title: "Device Coverage",
      description: "Coverage planning across viewport, OS, browser, and interaction modes.",
      icon: MonitorSmartphone
    }
  ]
};
