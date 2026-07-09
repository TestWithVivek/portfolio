import { LinkedInIcon, TopmateIcon, UdemyIcon, YouTubeIcon } from "@/components/ui/brand-icons";
import type { CommunityContent } from "@/types/site";

export const communityContent: CommunityContent = {
  id: "community",
  intro: {
    eyebrow: "Community & Personal Brand",
    title: "Beyond the test cases.",
    description:
      "Vivek shares QA craft in public — through content, mentorship, and teaching — building a community around better testing."
  },
  items: [
    {
      platform: "LinkedIn",
      icon: LinkedInIcon,
      tagline: "QA Thought Leader & Content Creator",
      stat: "13K+ followers",
      bullets: [
        "Actively sharing QA insights and automation deep-dives",
        "Consistent engagement building industry credibility",
        "Professional networking with the global QA community"
      ],
      cta: "View LinkedIn profile",
      url: "https://linkedin.com/in/vivek-vardhan-27j/",
      brandColor: "#0A66C2"
    },
    {
      platform: "YouTube",
      icon: YouTubeIcon,
      tagline: "Educational QA Video Channel",
      bullets: [
        "Manual & automation testing walkthroughs",
        "Playwright and Selenium tutorials",
        "Real-world QA use cases and career guidance"
      ],
      cta: "Watch on YouTube",
      url: "https://www.youtube.com/@TestTechJunction",
      brandColor: "#FF0000"
    },
    {
      platform: "Topmate",
      icon: TopmateIcon,
      tagline: "1:1 Mentorship & Career Guidance",
      bullets: [
        "Mentorship for junior QAs and students",
        "Resume review and interview preparation",
        "QA tools and resources shared for free"
      ],
      cta: "Book on Topmate",
      url: "https://topmate.io/testwith_vivek/",
      brandColor: "#FF6B4A"
    },
    {
      platform: "Udemy",
      icon: UdemyIcon,
      tagline: "Manual Software Testing from Scratch with Real Project",
      bullets: [
        "Instructor-led course on manual QA fundamentals",
        "Built around a real-world testing project",
        "Practical, project-based learning path"
      ],
      cta: "View course on Udemy",
      url: "https://www.udemy.com/course/manual-software-testing-from-scratch-with-real-project/?referralCode=166A1F093959185BC6F4",
      brandColor: "#A435F0"
    }
  ]
};
