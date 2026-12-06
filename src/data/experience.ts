import type { ExperienceContent } from "@/types/site";
import { qaStats, siteConfig } from "@/data/site";

export const experienceContent: ExperienceContent = {
  id: "experience",
  intro: {
    eyebrow: "Experience",
    title: "Quality engineering in production.",
    description: `${qaStats.experience} in QA across ${qaStats.platforms} production platforms.`
  },
  items: [
    {
      company: "RaftLabs Pvt. Ltd.",
      role: siteConfig.role,
      duration: "February 2023 – Present",
      techStack: ["Playwright", "Selenium WebDriver", "Java", "JavaScript", "Cucumber BDD", "Jenkins", "GitHub", "JIRA", "LambdaTest"],
      contributions: [
        "Owned end-to-end QA for web and mobile, covering functional, regression, API, integration, cross-browser, system, smoke, sanity, and UAT checks, with 99%+ test coverage.",
        "Designed and maintained Playwright (JavaScript) and Selenium WebDriver (Java, Page Object Model) frameworks, reducing test execution time by 60% and shortening a regression run from 3 hours to 45 minutes.",
        "Integrated Cucumber BDD suites into Jenkins and GitHub workflows for continuous testing, contributing to a 40% increase in deployment frequency.",
        `Used AI coding assistants to draft and debug tests and improve framework code, reducing regression and automation effort by about ${qaStats.aiEffort}.`,
        "Partnered with developers and product teams on risk, coverage, and defects. Managed test plans, traceability, and defect reporting in JIRA and Asana."
      ],
      achievementsLabel: "Additional achievements",
      achievements: [
        "Tested Android and iOS with LambdaTest across 50+ virtual devices, reducing device-specific bugs by 35%.",
        "Contributed to a 25% improvement in sprint velocity through test planning, QA reporting, and participation in Agile Scrum ceremonies.",
        "Validated ML-based features and AI usability, mentored 3 junior QA engineers, and established Testing Center of Excellence practices that improved team productivity by 30%."
      ]
    }
  ]
};
