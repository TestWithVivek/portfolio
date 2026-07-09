import { Code2, Mail, Network } from "lucide-react";
import type { HeroContent, NavItem, SocialLink } from "@/types/site";

const isGithubPages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true";

export const siteConfig = {
  name: "Vivek Vardhan",
  title: "Vivek Vardhan | QA Engineer & Test Automation Specialist",
  description:
    "Personal portfolio for Vivek Vardhan, a QA Engineer with 3.7+ years of experience in manual and automation testing, specializing in Playwright, Selenium, API testing, and CI/CD-driven release quality.",
  url: isGithubPages ? "https://testwithvivek.github.io/portfolio" : "https://testwithvivek.pages.dev",
  email: "qa.vivekvardhan@gmail.com",
  phone: "+91 9975902910",
  location: "Kolhapur, Maharashtra",
  keywords: [
    "Vivek Vardhan",
    "QA Engineer",
    "Software Testing",
    "Test Automation",
    "Playwright",
    "Selenium",
    "Quality Assurance",
    "Manual Testing",
    "API Testing",
    "CI/CD Testing"
  ]
} as const;

export const navPrimary: NavItem[] = [
  { label: "Home", href: "#top" },
  { label: "Experience", href: "#experience" },
  { label: "Case Studies", href: "#projects" },
  { label: "Community", href: "#community" }
];

export const navMore: NavItem[] = [
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Expertise", href: "#qa-expertise" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: "/resume/Vivek-Vardhan-Resume.pdf" }
];

export const navItems: NavItem[] = [
  ...navPrimary.slice(0, 1),
  { label: "About", href: "#about" },
  ...navPrimary.slice(1),
  ...navMore
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://linkedin.com/in/vivek-vardhan-27j/", icon: Network },
  { label: "GitHub", href: "https://github.com/TestWithVivek/", icon: Code2 },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail }
];

export const heroContent: HeroContent = {
  eyebrow: "Software Testing · QA Strategy · Automation",
  headline: "I help teams ship calm, reliable software.",
  badges: ["QA Automation Engineer", "Playwright", "Selenium", "API Testing", "Mentor", "Content Creator"],
  subheadline:
    "QA Engineer crafting automation frameworks that turn complex products into confident releases.",
  summary:
    "Vivek blends manual and automation testing across web, mobile, and AI-powered products, cutting regression cycles by 60% with Playwright and Selenium frameworks wired into CI/CD, while partnering with cross-functional Agile teams to ship dependable releases.",
  actions: [
    { label: "View Resume", href: "/resume/Vivek-Vardhan-Resume.pdf", variant: "primary" },
    { label: "Let's Connect", href: "#contact", variant: "secondary" }
  ],
  metrics: [
    { value: 3, suffix: ".7+", label: "Years in QA" },
    { value: 60, suffix: "%", label: "Regression cycle reduction" },
    { value: 4, suffix: "+", label: "Production platforms tested" }
  ]
};
