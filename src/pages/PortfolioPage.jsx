import { Suspense, lazy } from "react";
import HeroSection from "../sections/HeroSection";

// Sections below the hero are split into their own chunks. Their downloads
// start immediately (in parallel with the hero render) instead of waiting
// until React reaches them, so they are ready before most visitors scroll.
const loadExperience = import("../sections/ExperienceSection");
const loadJourney = import("../sections/JourneySection");
const loadSkills = import("../sections/SkillsSection");
const loadProjects = import("../sections/ProjectsSection");
const loadResume = import("../sections/ResumeSection");
const loadContact = import("../sections/ContactSection");

const ExperienceSection = lazy(() => loadExperience);
const JourneySection = lazy(() => loadJourney);
const SkillsSection = lazy(() => loadSkills);
const ProjectsSection = lazy(() => loadProjects);
const ResumeSection = lazy(() => loadResume);
const ContactSection = lazy(() => loadContact);

function PortfolioPage() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pb-20 pt-2 sm:px-6 lg:gap-10 lg:px-12">
      <HeroSection />
      <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
        <ExperienceSection />
        <JourneySection />
        <SkillsSection />
        <ProjectsSection />
        <ResumeSection />
        <ContactSection />
      </Suspense>
    </main>
  );
}

export default PortfolioPage;
