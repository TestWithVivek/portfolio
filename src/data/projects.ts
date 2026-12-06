import type { ProjectsContent } from "@/types/site";
import { siteConfig } from "@/data/site";

export const projectsContent: ProjectsContent = {
  id: "projects",
  intro: {
    eyebrow: "Case Studies",
    title: "Selected QA case studies.",
    description:
      "Selected work across AI content, enterprise workflows, civic engagement, planning software, and live music discovery."
  },
  items: [
    {
      name: "Draftly",
      tagline: "AI-Powered Content Generation Platform",
      platform: "Chrome Extension & Web App",
      url: "https://www.draftly.so",
      role: siteConfig.role,
      overview:
        "Draftly is an AI content generation platform shipping via a Chrome Extension and web app. Vivek owned test strategy and automation for its core content-generation and editing workflows.",
      problem:
        "A fast-shipping AI content platform needed dependable regression coverage across a Chrome Extension and web app without slowing releases.",
      approach:
        "A coverage-first approach prioritizing the highest-traffic AI content workflows for automation, backed by API-level checks to catch regressions before they reached the UI.",
      testingStrategy: ["Automation Framework", "API Testing", "Regression", "CI/CD"],
      automation: [
        "Automated critical user workflows using Playwright (JavaScript), reducing manual regression effort by 50%+ and accelerating release cycles.",
        "Built modular test scripts for functional, UI, and integration testing; managed the defect lifecycle via JIRA."
      ],
      challenges:
        "Keeping regression effort low while holding test coverage high as the product shipped new AI features on a fast cadence.",
      results: [
        "Reduced manual regression effort by 50%+",
        "Accelerated release cycles",
        "Sustained a 98% defect closure rate via JIRA"
      ],
      businessImpact:
        "Faster, safer releases let the product team ship new AI features on a tighter cadence without a corresponding rise in production defects.",
      metrics: ["95% Test Coverage", "50%+ Less Manual Regression Effort", "98% Closure Rate"],
      timeline: ["Problem", "Testing Strategy", "Framework", "Execution", "Results"],
      tech: ["Playwright", "JavaScript", "JIRA", "GitHub"],
      lessonsLearned:
        "Automating the highest-traffic workflows first delivered outsized regression-effort savings — full-surface automation wasn't necessary to hit a 50%+ effort reduction."
    },
    {
      name: "PSi",
      tagline: "Enterprise Business Process Automation",
      platform: "Web Platform",
      url: "https://psi.tech",
      overview:
        "PSi is an enterprise business process automation platform with AI-powered discussion workflows, tested across four major browsers and two operating systems.",
      problem:
        "An enterprise workflow platform with AI-powered discussion features needed reliable cross-browser regression coverage tied into CI/CD.",
      approach:
        "Combined Selenium-driven functional automation with structured cross-browser regression passes to catch platform-specific rendering and workflow issues early.",
      testingStrategy: [
        "Cross-browser testing across Chrome, Firefox, Safari, and Edge on Windows & macOS",
        "Functional and regression test suite design"
      ],
      automation: [
        "Automated critical workflows using Selenium WebDriver (Java).",
        "Integrated regression suites with CI/CD pipelines."
      ],
      challenges:
        "Validating AI-powered discussion workflows for correctness while keeping manual testing time low across browsers and platforms.",
      results: ["Reduced manual testing time by 40%", "Covered 4 major browsers across Windows & macOS"],
      businessImpact:
        "Consistent behavior across Chrome, Firefox, Safari, and Edge protected enterprise users' trust in day-to-day workflow reliability, regardless of their browser choice.",
      metrics: ["40% Less Manual Testing Time", "4 Browsers Covered"],
      tech: ["Selenium WebDriver", "Java", "LambdaTest"],
      lessonsLearned:
        "Testing AI-powered discussion features showed the value of pairing deterministic functional checks with exploratory validation — automation alone couldn't catch every AI-output edge case."
    },
    {
      name: "VoterIQ",
      tagline: "Citizen Engagement & Polling Platform",
      platform: "Mobile App + Web Panel",
      url: "https://play.google.com/store/apps/details?id=com.voteriq.app&hl=en_IN",
      overview:
        "VoterIQ is a citizen engagement and polling platform spanning Android, iOS, and an admin web panel, where reliability and accessibility directly affect civic participation.",
      problem:
        "A citizen engagement platform spanning Android, iOS, and an admin web panel needed stable mobile coverage and accessibility compliance.",
      approach:
        "Device-first end-to-end testing on real mobile targets, paired with accessibility-driven review of the admin panel.",
      testingStrategy: [
        "End-to-end testing across Android and iOS",
        "Cross-platform browser testing for the Admin Panel via LambdaTest"
      ],
      automation: ["Functional, UI, and regression testing across multiple devices."],
      challenges:
        "Reducing crash-causing defects on a citizen-facing mobile app while meeting WCAG 2.1 accessibility compliance on the web panel.",
      results: ["Reduced app crash rate by 15%", "Ensured WCAG 2.1 accessibility compliance on the Admin Panel"],
      businessImpact:
        "A more stable mobile app and an accessible admin panel meant more citizens could reliably use the platform to engage, without being blocked by crashes or accessibility barriers.",
      metrics: ["15% Fewer Crashes", "WCAG 2.1 Compliant"],
      tech: ["Android", "iOS", "LambdaTest", "WCAG 2.1"],
      lessonsLearned:
        "Treating WCAG 2.1 compliance as a first-class test requirement — not an afterthought — made the accessibility work far less costly to retrofit later."
    },
    {
      name: "Wendor Pro",
      tagline: "Wedding Planning SaaS Platform",
      platform: "Web & Mobile",
      url: "https://vendor.wendorapp.com",
      overview:
        "Wendor Pro is a multi-role wedding planning SaaS platform handling contracts, invoices, and payments across web and mobile.",
      problem:
        "A multi-role wedding planning SaaS platform needed reliable payment validation and template accuracy across contracts, invoices, and dashboards.",
      approach:
        "Template-accuracy testing for every tokenized document type, combined with strict end-to-end payment validation given the platform's PCI DSS obligations.",
      testingStrategy: [
        "Template validation testing for contracts, questionnaires, emails, and invoice generation using tokenized fields",
        "Multi-role workflow interoperability testing"
      ],
      automation: ["Built a reusable Playwright automation framework for real-time dashboards and critical workflows."],
      challenges:
        "Ensuring end-to-end payment validation met PCI DSS compliance across a multi-role, template-heavy platform.",
      results: ["Ensured PCI DSS-compliant payment validation", "Delivered a reusable Playwright framework for ongoing regression"],
      businessImpact:
        "Reliable, compliant payment flows protected both platform trust and the vendors relying on Wendor Pro to get paid correctly and on time.",
      metrics: ["PCI DSS Compliant", "Reusable Playwright Framework"],
      tech: ["Playwright", "PCI DSS"],
      lessonsLearned:
        "Building a reusable Playwright framework around the platform's real-time dashboards paid off immediately — the same suite covered new critical workflows without a rebuild."
    },
    {
      name: "CeolX",
      tagline: "Live Music & Event Discovery",
      platform: "iOS & Android App",
      url: "https://ceolx.com/",
      overview:
        "I worked on CeolX, a mobile platform that helps people find live music, artists, venues, and festivals. Artists and event organisers use it to publish listings and reach local audiences.",
      highlights: ["Live event discovery", "Artist profiles", "Venue and festival listings"]
    }
  ]
};