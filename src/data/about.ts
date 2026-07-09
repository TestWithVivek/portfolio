import type { AboutContent } from "@/types/site";

export const aboutContent: AboutContent = {
  id: "about",
  intro: {
    eyebrow: "About",
    title: "Quality thinking with product taste.",
    description:
      "A focused introduction to how Vivek approaches testing, collaboration, and long-term craft."
  },
  portrait: {
    image: "/images/portrait.jpg",
    initials: "VV",
    label: "Vivek Vardhan, QA Engineer",
    badge: "3.7+ years in QA",
    floatingTitle: "QA Engineer, RaftLabs Pvt. Ltd.",
    floatingText: "Based in Kolhapur, Maharashtra — testing web, mobile, and AI-powered products."
  },
  blocks: [
    {
      title: "Introduction",
      body:
        "Vivek is a results-driven QA Engineer with 3.7+ years of expertise in manual and automation testing across web and mobile applications, with a proven track record of reducing regression cycles by 60% through scalable automation frameworks built on Playwright and Selenium."
    },
    {
      title: "Story",
      body:
        "As QA Engineer at RaftLabs Pvt. Ltd. since February 2023, Vivek has tested production platforms including Draftly, PSi, VoterIQ, and Wendor Pro, designing comprehensive test strategies, implementing CI/CD pipelines, and leading quality initiatives that drive faster releases and enhanced product reliability."
    },
    {
      title: "Philosophy",
      body:
        "Vivek works with a strong collaborative approach alongside cross-functional teams in Agile environments, applying Shift-Left, TDD, and BDD practices and contributing to a Testing Center of Excellence that raised team-wide QA standards."
    },
    {
      title: "Beyond testing",
      body:
        "Vivek shares QA insights as a LinkedIn thought leader with 13K+ followers, runs a YouTube channel on manual and automation testing, and mentors junior QAs and students through 1:1 sessions on Topmate."
    }
  ]
};
