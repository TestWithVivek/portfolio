import type { ExperienceContent } from "@/types/site";

export const experienceContent: ExperienceContent = {
  id: "experience",
  intro: {
    eyebrow: "Experience",
    title: "A timeline built around release confidence.",
    description:
      "Each role reflects a practical mix of exploratory testing, automation, collaboration, and measurable delivery impact."
  },
  labels: {
    impact: "Impact"
  },
  items: [
    {
      company: "RaftLabs Pvt. Ltd.",
      role: "QA Engineer",
      duration: "February 2023 - Present",
      techStack: [
        "Playwright",
        "Selenium WebDriver",
        "Java",
        "JavaScript",
        "Cucumber BDD",
        "Jenkins",
        "GitHub",
        "JIRA",
        "LambdaTest"
      ],
      contributions: [
        "Executed comprehensive manual and automation testing across web and mobile platforms (functional, regression, cross-browser, system, integration, sanity, smoke, UAT), ensuring 99%+ test coverage.",
        "Architected scalable automation frameworks using Playwright (JavaScript) and Selenium (Java, POM), achieving a 60% reduction in test execution time and cutting regression cycles from 3 hours to 45 minutes.",
        "Integrated Cucumber BDD, Jenkins, and GitHub with automation pipelines for continuous testing within CI/CD workflows, improving deployment frequency by 40%."
      ],
      impact:
        "Reduced regression cycles by 60%, lifted deployment frequency by 40%, and raised release confidence across web, mobile, and AI-powered product surfaces.",
      achievementsLabel: "Expanded achievements",
      achievements: [
        "Performed mobile testing on Android and iOS using LambdaTest across 50+ virtual devices, reducing device-specific bugs by 35%.",
        "Led test planning, RTM maintenance, defect tracking, and QA reporting using JIRA and Asana while participating in Agile ceremonies (standups, sprint planning, retrospectives), contributing to a 25% improvement in sprint velocity.",
        "Contributed to ML-based feature testing and AI usability validation; mentored 3 junior QA members and established best practices through a Testing Center of Excellence, improving team productivity by 30%."
      ]
    }
  ]
};
