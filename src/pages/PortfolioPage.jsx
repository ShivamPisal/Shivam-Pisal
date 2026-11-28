import HeroSection from "../sections/HeroSection";
import ExperienceSection from "../sections/ExperienceSection";
import JourneySection from "../sections/JourneySection";
import SkillsSection from "../sections/SkillsSection";
import ProjectsSection from "../sections/ProjectsSection";
import ResumeSection from "../sections/ResumeSection";
import ContactSection from "../sections/ContactSection";

// Sections are imported directly (not React.lazy): the page is prerendered at
// build time, and lazy sections inside a Suspense boundary hydrate late, which
// left buttons and the contact form unresponsive for several seconds.
// Together the sections are only ~11 KB gzipped.
function PortfolioPage() {
  return (
    <main id="main" tabIndex={-1} className="mx-auto flex outline-none w-full max-w-7xl flex-col gap-8 px-4 pb-20 pt-2 sm:px-6 lg:gap-10 lg:px-12">
      <HeroSection />
      <ExperienceSection />
      <JourneySection />
      <SkillsSection />
      <ProjectsSection />
      <ResumeSection />
      <ContactSection />
    </main>
  );
}

export default PortfolioPage;
