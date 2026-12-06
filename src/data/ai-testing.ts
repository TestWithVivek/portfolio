import { Bug, Code2, ListChecks, Search, Workflow } from "lucide-react";
import { qaStats } from "@/data/site";

export const aiTools = ["Claude", "OpenAI Codex", "GitHub Copilot", "ChatGPT"];

export const aiTestingContent = {
  id: "ai-testing",
  intro: {
    eyebrow: "AI-Assisted Testing",
    title: "AI-Powered Testing & Intelligent Automation",
    description: "I use AI coding assistants to draft tests, improve frameworks, and explore gaps in coverage. I review the suggestions, run the tests, and investigate failures myself."
  },
  result: qaStats.aiEffort,
  workflow: [
    { title: "Generate and refine scripts", text: "Draft Playwright and Selenium checks, then review selectors, assertions, and test data.", icon: Code2 },
    { title: "Design scenarios and test cases", text: "Turn requirements into test cases and look for edge cases across core user journeys.", icon: ListChecks },
    { title: "Improve frameworks and regression suites", text: "Refactor shared test code and build reusable checks for faster regression automation.", icon: Workflow },
    { title: "Debug automation failures", text: "Use traces and logs to investigate failures, then verify fixes with targeted reruns.", icon: Bug },
    { title: "Support exploratory and AI application testing", text: "Explore unexpected inputs and assess how AI-powered features behave in realistic workflows.", icon: Search }
  ]
};
