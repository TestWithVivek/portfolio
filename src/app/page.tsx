import { AboutSection } from "@/components/about/about-section";
import { CertificationsSection } from "@/components/certifications/certifications-section";
import { CommunitySection } from "@/components/community/community-section";
import { ContactSection } from "@/components/contact/contact-section";
import { ExpertiseSection } from "@/components/expertise/expertise-section";
import { ExperienceSection } from "@/components/experience/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/projects/projects-section";
import { SkillsSection } from "@/components/skills/skills-section";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <CommunitySection />
      <SkillsSection />
      <CertificationsSection />
      <ExpertiseSection />
      <ContactSection />
    </main>
  );
}
