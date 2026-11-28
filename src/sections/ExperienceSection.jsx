import { workExperience } from "../data/portfolioData";
import SectionTitle from "../components/SectionTitle";
import TimelineSection from "../components/TimelineSection";
import Reveal from "../components/Reveal";

function ExperienceSection() {
  return (
    <Reveal
      id="experience"
      className="section-shell surface-muted animated-border relative overflow-hidden rounded-lg px-4 py-10 sm:px-6 md:py-16 lg:px-10"
    >
      <div className="section-aurora" />
      <div className="glass-panel absolute inset-0 -z-10 rounded-lg" />
      <SectionTitle
        eyebrow="Experience"
        title="Building real-world software across full-stack, cloud, and industrial systems"
        subtitle="Hands-on experience contributing to production applications, REST APIs, React interfaces, SQL workflows, AWS services, factory requirements, and AI-assisted development."
      />

      <TimelineSection
        items={workExperience}
        emptyState={{
          eyebrow: "Ready For Future Updates",
          title: "Add internships, jobs, or freelance work here later",
          description:
            "This section is intentionally prepared for your future experience entries. When you get an internship, job, or freelance project, you only need to add title, org, period, details, and icon in the data file.",
        }}
      />
    </Reveal>
  );
}

export default ExperienceSection;
