import HeroSection from "../sections/HeroSection";
import ProjectsSection from "../sections/ProjectsSection";
import ExperienceSection from "../sections/ExperienceSection";
import SkillsSection from "../sections/SkillsSection";
import JourneySection from "../sections/JourneySection";
import ResumeSection from "../sections/ResumeSection";
import ContactSection from "../sections/ContactSection";

// Sections are imported directly (not React.lazy): the page is prerendered at
// build time, and lazy sections inside a Suspense boundary hydrate late.
// Order: work first, because that's what visitors come for.
function PortfolioPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <JourneySection />
      <ResumeSection />
      <ContactSection />
    </main>
  );
}

export default PortfolioPage;
