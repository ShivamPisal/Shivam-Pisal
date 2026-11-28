import { useState } from "react";
import { AnimatePresence, m as motion, useReducedMotion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { skillCategories } from "../data/portfolioData";
import { smoothEase, subskillMeta, skillAccentMeta } from "../data/sectionMeta";
import SectionTitle from "../components/SectionTitle";
import Reveal, { itemVariants } from "../components/Reveal";

function SkillsSection() {
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <Reveal
      id="skills"
      className="section-shell surface-soft animated-border relative overflow-hidden rounded-lg px-4 py-10 sm:px-6 md:py-16 lg:px-10"
    >
      <div className="section-aurora" />
      <div className="glass-panel absolute inset-0 -z-10 rounded-lg" />
      <SectionTitle
        eyebrow="Skills"
        title="Skills, Tools, and Technologies"
        subtitle="A focused overview of the languages, frameworks, cloud services, databases, industrial tools, and AI-assisted workflows I use while building software."
      />

      <motion.div
        variants={itemVariants}
        className="mx-auto -mt-4 mb-8 flex max-w-3xl flex-wrap justify-center gap-3 md:-mt-6"
      >
        {skillCategories.map((cat, idx) => (
          <button
            key={cat.category}
            onClick={() => setActiveTab(idx)}
            className={`interactive-ring relative overflow-hidden rounded-md border px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition focus-ring md:text-base ${
              activeTab === idx
                ? "border-metallic-gold bg-vintage-dark text-vintage-base dark:bg-vintage-base dark:text-vintage-dark"
                : "border-metallic-gold/20 bg-white/35 text-vintage-dark hover:border-metallic-gold/45 dark:bg-white/[0.03] dark:text-vintage-base"
            }`}
          >
            {cat.category}
          </button>
        ))}
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={skillCategories[activeTab].category}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.35, ease: smoothEase }}
          className="grid gap-4 md:grid-cols-2"
        >
          {skillCategories[activeTab].skills.map((skill) => {
            const PrimaryIcon = skill.icon;
            const AccentIcon = skill.accentIcon;
            const accentMeta = skillAccentMeta[skill.name];

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.38, ease: smoothEase }}
                whileHover={reduceMotion ? undefined : { y: -6 }}
                className="group premium-card animated-border glass-panel rounded-lg p-5 text-left"
              >
                {AccentIcon && (
                  <motion.div
                    className="pointer-events-none absolute -right-3 -top-4 text-metallic-gold/10 transition group-hover:text-metallic-gold/16 dark:text-metallic-champagne/8"
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            y: [0, -8, 0],
                            rotate: [0, 4, 0],
                          }
                    }
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <AccentIcon size={96} strokeWidth={1.25} />
                  </motion.div>
                )}
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-lg border transition duration-300 group-hover:shadow-[0_0_20px_rgba(124,110,230,0.18)] ${
                      accentMeta?.badgeClassName ??
                      "border-metallic-gold/22 bg-metallic-gold/10"
                    }`}
                  >
                    <PrimaryIcon
                      size={26}
                      strokeWidth={1.8}
                      className={accentMeta?.iconClassName ?? "text-metallic-gold"}
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-heading text-xl font-semibold text-vintage-dark dark:text-vintage-base md:text-2xl">
                      {skill.name}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-metallic-gold/12 pt-4">
                      {skill.subskills.map((subskill) => {
                        const meta = subskillMeta[subskill];
                        const SubskillIcon = meta?.icon ?? BadgeCheck;

                        return (
                          <span
                            key={subskill}
                            className="inline-flex items-center gap-2 rounded-md border border-metallic-gold/16 bg-white/68 px-3 py-2 text-xs font-semibold tracking-[0.08em] text-vintage-dark transition hover:-translate-y-0.5 hover:border-metallic-gold/35 dark:bg-white/[0.04] dark:text-vintage-base"
                          >
                            <span
                              className={`inline-flex h-6 w-6 items-center justify-center rounded-md border ${meta?.badgeClassName ?? "bg-metallic-gold/10 border-metallic-gold/20"}`}
                            >
                              <SubskillIcon
                                size={13}
                                className={meta?.iconClassName ?? "text-metallic-gold"}
                              />
                            </span>
                            {subskill}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </Reveal>
  );
}

export default SkillsSection;
