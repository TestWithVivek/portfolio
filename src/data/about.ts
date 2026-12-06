import { Code2, GitBranch, MonitorSmartphone, Users } from "lucide-react";
import { qaStats, siteConfig } from "@/data/site";

export const aboutContent = {
  id: "about",
  intro: {
    eyebrow: "About",
    title: "I help teams ship with confidence.",
    description: `With ${qaStats.experience.toLowerCase()} in QA, I’ve tested ${qaStats.platforms} production platforms across web, mobile, and AI-powered products, combining hands-on exploratory testing with maintainable automation. My projects include CeolX, a live music discovery app.`
  },
  portrait: {
    image: "/images/portrait.webp",
    label: siteConfig.name
  },
  blocks: [
    {
      title: "Web, mobile & API testing",
      body: "I cover core user journeys through manual and exploratory testing, with API and integration checks to catch issues across layers.",
      icon: MonitorSmartphone
    },
    {
      title: "Maintainable automation",
      body: "I build Playwright suites in JavaScript and Selenium WebDriver suites in Java, using AI assistants to draft tests, review edge cases, and improve code.",
      icon: Code2
    },
    {
      title: "Continuous testing",
      body: "I integrate automated checks into Jenkins and GitHub workflows, bringing testing earlier into development through shift-left, TDD, and BDD practices.",
      icon: GitBranch
    },
    {
      title: "Cross-functional delivery",
      body: "I work with developers and product teams in Agile Scrum, help raise QA standards through a Testing Center of Excellence, and mentor junior testers.",
      icon: Users
    }
  ]
};
