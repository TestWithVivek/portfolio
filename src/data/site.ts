import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";

const isGithubPages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true";

export const resumePath = "/resume/Vivek-Vardhan-Resume.pdf";

export const qaStats = {
  experience: "3 Years 11 Months+",
  platforms: "9+",
  aiEffort: "30–40%"
} as const;

const city = "Ichalkaranji";
const role = "Quality Assurance Engineer";

export const siteConfig = {
  name: "Vivek Vardhan",
  role,
  title: `Vivek Vardhan | ${role}`,
  description: `Quality Assurance Engineer with ${qaStats.experience.toLowerCase()} of experience testing ${qaStats.platforms} production platforms. Specializing in Playwright, Selenium, API testing, CI/CD, and AI-assisted automation.`,
  url: isGithubPages ? "https://testwithvivek.github.io/portfolio/" : "https://testwithvivek.pages.dev",
  email: "qa.vivekvardhan@gmail.com",
  phone: "+91 9975902910",
  city,
  location: city + ", Maharashtra, India",
  keywords: [
    "Vivek Vardhan", role, "Software Testing", "Test Automation",
    "Playwright", "Selenium", "Quality Assurance", "Manual Testing", "API Testing",
    "CI/CD Testing", "AI-assisted testing"
  ]
} as const;

export const navPrimary = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Case Studies", href: "#projects" },
  { label: "AI Testing", href: "#ai-testing" },
  { label: "Skills", href: "#skills" }
];

export const navMore = [
  { label: "Certifications", href: "#certifications" },
  { label: "Community", href: "#community" },
  { label: "QA Expertise", href: "#qa-expertise" }
];

export const navItems = [
  { label: "Home", href: "#top" },
  ...navPrimary,
  ...navMore,
  { label: "Contact", href: "#contact" }
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/in/vivek-vardhan-27j/", value: "vivek-vardhan-27j", icon: LinkedInIcon },
  { label: "GitHub", href: "https://github.com/TestWithVivek/", value: "TestWithVivek", icon: GitHubIcon },
  { label: "Email", href: `mailto:${siteConfig.email}`, value: siteConfig.email, icon: Mail }
];

export const heroContent = {
  headline: "Building Quality Into",
  headlineAccent: "Every Release.",
  description: "Quality Assurance Engineer specializing in Playwright, Selenium, API testing, and AI-assisted test automation. I build scalable automation that helps teams ship reliable software faster.",
  badges: [role, "Playwright", "Selenium", "API Testing", "AI-Assisted Testing", "Quality Engineering"],
  metrics: [
    { value: qaStats.experience, label: "QA Experience" },
    { value: qaStats.platforms, label: "Production Platforms Tested" },
    { value: qaStats.aiEffort, label: "Less Regression & Automation Effort", detail: "Through AI-assisted workflows" }
  ]
};
