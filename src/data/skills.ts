import {
  Bot,
  Box,
  Braces,
  Bug,
  ClipboardList,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileSearch,
  GitBranch,
  Globe,
  MonitorSmartphone,
  Package,
  PlugZap,
  SearchCheck,
  Server,
  Settings,
  ShieldCheck,
  Sparkles,
  Terminal,
  TestTube2,
  Wrench,
  Workflow
} from "lucide-react";
import type { SkillsContent } from "@/types/site";

export const skillsContent: SkillsContent = {
  id: "skills",
  intro: {
    eyebrow: "Skills",
    title: "A practical quality toolkit.",
    description:
      "Core competencies built across 3.7+ years of manual and automation testing on web, mobile, and AI-powered products."
  },
  categories: [
    {
      title: "Automation Frameworks",
      description: "Scalable, maintainable automation across UI and workflow layers.",
      icon: Bot,
      skills: [
        { name: "Selenium WebDriver", level: "Advanced", score: 90, icon: TestTube2 },
        { name: "Playwright", level: "Advanced", score: 92, icon: Workflow },
        { name: "Cucumber BDD", level: "Strong", score: 82, icon: GitBranch },
        { name: "TestNG", level: "Strong", score: 80, icon: Box },
        { name: "POM", level: "Advanced", score: 86, icon: FileSearch },
        { name: "Maven", level: "Strong", score: 78, icon: Package }
      ]
    },
    {
      title: "Programming",
      description: "Readable test code and reliable helper abstractions.",
      icon: Code2,
      skills: [
        { name: "Java", level: "Advanced", score: 88, icon: Braces },
        { name: "JavaScript", level: "Advanced", score: 86, icon: Code2 },
        { name: "SQL", level: "Strong", score: 78, icon: Database }
      ]
    },
    {
      title: "CI/CD",
      description: "Quality gates wired into continuous testing pipelines.",
      icon: GitBranch,
      skills: [
        { name: "Jenkins", level: "Strong", score: 80, icon: Settings },
        { name: "Git", level: "Advanced", score: 86, icon: GitBranch },
        { name: "GitHub", level: "Advanced", score: 86, icon: Terminal }
      ]
    },
    {
      title: "API Testing",
      description: "Request, response, and RESTful contract validation.",
      icon: PlugZap,
      skills: [
        { name: "Postman", level: "Advanced", score: 86, icon: PlugZap },
        { name: "RESTful APIs", level: "Advanced", score: 84, icon: Globe }
      ]
    },
    {
      title: "Cloud/Platforms",
      description: "Cross-device and cloud-hosted execution coverage.",
      icon: Cloud,
      skills: [
        { name: "LambdaTest", level: "Advanced", score: 88, icon: Cloud },
        { name: "Firebase", level: "Strong", score: 76, icon: Server }
      ]
    },
    {
      title: "Testing Types",
      description: "Full-surface coverage from functional to compliance-driven checks.",
      icon: SearchCheck,
      skills: [
        { name: "Functional & Regression", level: "Advanced", score: 90, icon: Workflow },
        { name: "Cross-Browser & Mobile", level: "Advanced", score: 86, icon: MonitorSmartphone },
        { name: "Integration, Sanity & Smoke", level: "Advanced", score: 88, icon: SearchCheck },
        { name: "System & UAT", level: "Strong", score: 82, icon: ShieldCheck }
      ]
    },
    {
      title: "Management",
      description: "Test planning, traceability, and defect lifecycle ownership.",
      icon: Wrench,
      skills: [
        { name: "JIRA", level: "Advanced", score: 88, icon: Wrench },
        { name: "Asana", level: "Strong", score: 78, icon: ClipboardList },
        { name: "Test Planning & RTM", level: "Advanced", score: 86, icon: FileSearch },
        { name: "Defect Tracking", level: "Advanced", score: 90, icon: Bug }
      ]
    },
    {
      title: "Methodologies",
      description: "SDLC and STLC practices for fast, correct delivery.",
      icon: Workflow,
      skills: [
        { name: "Agile & Scrum", level: "Advanced", score: 88, icon: Workflow },
        { name: "TDD & BDD", level: "Strong", score: 82, icon: GitBranch },
        { name: "Shift-Left Testing", level: "Strong", score: 80, icon: ShieldCheck }
      ]
    },
    {
      title: "AI Tools",
      description: "AI-assisted testing and usability validation.",
      icon: Cpu,
      skills: [
        { name: "ChatGPT", level: "Strong", score: 80, icon: Sparkles },
        { name: "GitHub Copilot", level: "Strong", score: 78, icon: Bot },
        { name: "Cloud AI", level: "Growing", score: 70, icon: Cpu }
      ]
    }
  ]
};
