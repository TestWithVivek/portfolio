import { Bot, ClipboardList, Cloud, Code2, GitBranch, SearchCheck, Sparkles, TestTube2, Workflow } from "lucide-react";
import { aiTools } from "@/data/ai-testing";
import { qaStats } from "@/data/site";

export const skillsContent = {
  id: "skills",
  intro: {
    eyebrow: "Skills",
    title: "Technical skills",
    description: `Tools and practices I’ve applied across ${qaStats.platforms} production platforms in ${qaStats.experience.toLowerCase()} of QA experience.`
  },
  categories: [
    { title: "Automation Testing", icon: Bot, skills: ["Playwright", "Selenium WebDriver", "TestNG", "Cucumber BDD", "Page Object Model", "Maven"] },
    { title: "Programming", icon: Code2, skills: ["Java", "JavaScript", "SQL"] },
    { title: "AI-Assisted Development & Testing", icon: Sparkles, skills: [...aiTools, "Cloud AI"] },
    { title: "API Testing", icon: TestTube2, skills: ["Postman", "REST API Testing"] },
    { title: "CI/CD & Version Control", icon: GitBranch, skills: ["Jenkins", "Git", "GitHub"] },
    { title: "Testing Expertise", icon: SearchCheck, skills: ["Functional Testing", "Regression Testing", "Smoke Testing", "Sanity Testing", "Integration Testing", "Cross-Browser Testing", "Mobile Testing", "API Testing", "AI Application Testing", "System Testing", "UAT"] },
    { title: "Test Management", icon: ClipboardList, skills: ["JIRA", "Asana", "Test Planning", "RTM", "Defect Management"] },
    { title: "Cloud & Platforms", icon: Cloud, skills: ["LambdaTest", "Firebase"] },
    { title: "Methodologies", icon: Workflow, skills: ["Agile & Scrum", "TDD & BDD", "Shift-Left Testing", "SDLC & STLC"] }
  ]
};
