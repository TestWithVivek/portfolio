import { LinkedInIcon, TopmateIcon, UdemyIcon, YouTubeIcon } from "@/components/ui/brand-icons";
import type { CommunityContent } from "@/types/site";

export const communityContent: CommunityContent = {
  id: "community",
  intro: {
    eyebrow: "Community",
    title: "Teaching, mentoring, and sharing QA.",
    description: "I share testing walkthroughs and automation tips, teach manual QA, and mentor junior testers."
  },
  items: [
    {
      platform: "LinkedIn",
      icon: LinkedInIcon,
      tagline: "QA articles and automation walkthroughs",
      stat: "16K followers",
      bullets: [
        "QA insights and automation deep dives",
        "Discussion and networking with the global QA community"
      ],
      cta: "View LinkedIn profile",
      url: "https://linkedin.com/in/vivek-vardhan-27j/"
    },
    {
      platform: "YouTube",
      icon: YouTubeIcon,
      tagline: "TestWithVivek · Test Tech Junction",
      bullets: [
        "Manual and automation testing walkthroughs",
        "Playwright and Selenium tutorials",
        "Real-world QA use cases and career guidance"
      ],
      cta: "Watch on YouTube",
      url: "https://www.youtube.com/@TestTechJunction"
    },
    {
      platform: "Topmate",
      icon: TopmateIcon,
      tagline: "1:1 Mentorship & Career Guidance",
      bullets: [
        "Mentorship for junior QAs and students",
        "Resume review and interview preparation",
        "Free QA tools and resources"
      ],
      cta: "Book on Topmate",
      url: "https://topmate.io/testwith_vivek/"
    },
    {
      platform: "Udemy",
      icon: UdemyIcon,
      tagline: "Manual Software Testing from Scratch with Real Project",
      bullets: [
        "Instructor-led course on manual QA fundamentals",
        "Hands-on practice with a real-world testing project"
      ],
      cta: "View course on Udemy",
      url: "https://www.udemy.com/course/manual-software-testing-from-scratch-with-real-project/?referralCode=166A1F093959185BC6F4"
    }
  ]
};
