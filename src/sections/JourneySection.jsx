import { useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { educationTimeline, experienceTimeline } from "../data/portfolioData";
import { smoothEase, journeyTabs } from "../data/sectionMeta";
import SectionTitle from "../components/SectionTitle";
import TimelineSection from "../components/TimelineSection";
import Reveal, { itemVariants } from "../components/Reveal";

function JourneySection() {
  const [journeyTab, setJourneyTab] = useState("experience");
  const activeJourney =
    journeyTab === "education" ? educationTimeline : experienceTimeline;

  return (
    <Reveal
      id="about"
      className="section-shell surface-muted animated-border relative overflow-hidden rounded-lg px-4 py-10 sm:px-6 md:py-16 lg:px-10"
    >
      <div className="section-aurora" />
      <div className="glass-panel absolute inset-0 -z-10 rounded-lg" />
      <SectionTitle
        eyebrow="Journey"
        title="A practical path across software, cloud, and AI workflows"
        subtitle="My learning and work experience focus on useful software systems, real operational problems, and modern AI-assisted development."
      />

      <motion.div
        variants={itemVariants}
        className="premium-card mx-auto mb-8 max-w-3xl rounded-lg border border-metallic-gold/18 bg-white/55 p-5 text-center shadow-[0_12px_28px_rgba(30,20,12,0.08)] dark:bg-white/[0.03]"
      >
        <p className="text-sm leading-7 text-vintage-dark/82 dark:text-vintage-base/74 md:text-base md:leading-8">
          I’m an AI-assisted software engineer focused on practical web,
          cloud, and industrial software. My work spans Java, Spring Boot,
          React, SQL workflows, AWS services, and factory-focused applications.
          I enjoy solving real-world problems with help from tools like
          Cursor, Codex, and Claude.
        </p>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="mx-auto mb-8 flex max-w-md flex-wrap justify-center gap-3"
      >
        {journeyTabs.map((tab) => {
          const TabIcon = tab.icon;

          return (
            <button
              key={tab.id}
              onClick={() => setJourneyTab(tab.id)}
              className={`interactive-ring relative min-w-[9rem] rounded-md border px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition ${
                journeyTab === tab.id
                  ? "border-metallic-gold bg-vintage-dark text-vintage-base dark:bg-vintage-base dark:text-vintage-dark"
                  : "border-metallic-gold/20 bg-white/45 text-vintage-dark hover:border-metallic-gold/45 dark:bg-white/[0.03] dark:text-vintage-base"
              }`}
            >
              {journeyTab === tab.id && (
                <motion.span
                  layoutId="journey-tab"
                  className="absolute inset-0 -z-10 rounded-md bg-vintage-dark dark:bg-vintage-base"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                <TabIcon
                  size={16}
                  className={journeyTab === tab.id ? "" : tab.iconClassName}
                />
                {tab.label}
              </span>
            </button>
          );
        })}
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={journeyTab}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.35, ease: smoothEase }}
        >
          <TimelineSection items={activeJourney} emptyState={null} />
        </motion.div>
      </AnimatePresence>
    </Reveal>
  );
}

export default JourneySection;
