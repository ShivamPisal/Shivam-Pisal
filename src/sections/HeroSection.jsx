import { useEffect, useState } from "react";
import { m as motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Cloud,
  Download,
  Layers3,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import {
  heroTechItems,
  heroSkillTickerItems,
  subskillMeta,
  heroPillMeta,
  heroImage,
  resumeFile,
} from "../data/sectionMeta";
import Reveal, { itemVariants } from "../components/Reveal";

function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [stableMobileHero, setStableMobileHero] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const updateStableHero = () => setStableMobileHero(mediaQuery.matches);

    updateStableHero();
    mediaQuery.addEventListener("change", updateStableHero);

    return () => mediaQuery.removeEventListener("change", updateStableHero);
  }, []);

  const shouldDisableHeroBlur = stableMobileHero;

  return (
    <section
      id="hero"
      className="hero-section section-shell surface-soft animated-border relative isolate overflow-hidden rounded-lg px-4 py-6 sm:px-6 md:px-7 lg:px-9 xl:px-10"
    >
      <div className="section-aurora" />
      <div className="glass-panel absolute inset-0 -z-20 rounded-lg" />
      <div className="absolute inset-0 -z-10 overflow-hidden rounded-lg">
        <div className="absolute inset-0 soft-grid opacity-45 dark:opacity-30" />
        <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-accent/14 to-transparent" />
        <div className="absolute bottom-0 right-0 h-24 w-full bg-gradient-to-t from-steel/12 to-transparent" />
        <div className="absolute inset-0 bg-sheen-hero" />
      </div>

      <div className="grid items-center gap-7 md:gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(20rem,0.92fr)]">
        <Reveal
          as="div"
          amount={0.15}
          eager
          className="relative z-10 order-2 text-center lg:order-1 lg:-translate-y-4 lg:text-left xl:-translate-y-5"
        >
          <motion.h1
            variants={itemVariants}
            className="font-heading text-hero font-extrabold leading-[0.94] text-balance sm:text-hero-md lg:text-hero-lg"
          >
            <span className="text-ink dark:text-white">Shivam</span>{" "}
            <span className="text-accent">Pisal</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-accent/22 bg-white/68 px-4 py-2 text-base font-semibold text-ink shadow-raised dark:bg-white/[0.05] dark:text-paper sm:text-lg lg:justify-start"
          >
            <ShieldCheck size={22} className="text-accent" />
            AI-Assisted Software Engineer
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-3 flex justify-center lg:justify-start"
          >
            <p className="max-w-xl text-pretty font-heading text-2xl font-semibold leading-tight text-ink dark:text-paper sm:text-[1.65rem]">
              Building clean, AI-assisted software for web, cloud, and
              industry.
            </p>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-3 max-w-2xl text-center text-base leading-7 text-ink/78 dark:text-paper/72 lg:mx-0 lg:text-left xl:text-[1.05rem] xl:leading-7"
          >
            Software Engineer with 1+ year of experience building full-stack,
            cloud, and industrial software using Java, Spring Boot, React,
            SQL, and AWS. I use AI-assisted tools like Cursor, Codex, and
            Claude to improve development speed, debugging, and real-world
            problem solving.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-3.5 flex justify-center lg:justify-start"
          >
            <div className="hero-divider" />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start"
          >
            {heroTechItems.map((item) => {
              const meta = heroPillMeta[item];
              const ItemIcon = meta?.icon ?? BadgeCheck;

              return (
                <span
                  key={item}
                  className="chip-soft-color inline-flex items-center gap-2 rounded-full border border-accent/18 bg-white/58 px-3 py-1.5 text-xs font-semibold uppercase tracking-label text-ink/78 transition hover:border-accent/36 hover:bg-white/78 dark:bg-white/[0.04] dark:text-paper/78"
                >
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${meta?.badgeClassName ?? "bg-accent/10 border-accent/20"}`}
                  >
                    <ItemIcon
                      size={11}
                      className={meta?.iconClassName ?? "text-accent"}
                    />
                  </span>
                  {item}
                </span>
              );
            })}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start"
          >
            <a
              href="#projects"
              className="interactive-ring animated-border btn-gradient-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold uppercase tracking-label transition duration-300 sm:w-auto"
            >
              View Projects
              <ArrowRight size={18} />
            </a>
            <a
              href={resumeFile}
              download="Shivam-Pisal-Resume.pdf"
              className="interactive-ring btn-soft-accent inline-flex w-full items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold uppercase tracking-label transition duration-300 sm:w-auto"
            >
              <Download size={18} />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-4 grid gap-2 border-t border-accent/12 pt-3 sm:grid-cols-3"
          >
            {[
              { label: "Focus", value: "Real-World Software" },
              { label: "Approach", value: "AI-Assisted Engineering" },
              { label: "Based In", value: "Pune, India" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-accent/14 bg-white/42 px-3 py-2.5 dark:bg-white/[0.025]"
              >
                <p className="text-micro uppercase tracking-caps text-ink/65 dark:text-paper/45">
                  {item.label}
                </p>
                <p className="mt-1.5 text-sm font-semibold leading-snug text-ink dark:text-paper">
                  {item.value}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="premium-card mt-3 hidden overflow-hidden rounded-lg border border-accent/18 bg-white/52 p-2 shadow-raised backdrop-blur-sm dark:bg-white/[0.035] lg:block"
          >
            <div className="flex items-center">
              <div className="relative min-w-0 flex-1 overflow-hidden">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white/80 to-transparent dark:from-night/80" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white/80 to-transparent dark:from-night/80" />
                <motion.div
                  className="flex w-max items-center gap-3"
                  animate={
                    reduceMotion
                      ? undefined
                      : {
                          x: ["0%", "-50%"],
                        }
                  }
                  transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  {[...heroSkillTickerItems, ...heroSkillTickerItems].map(
                    (skill, index) => {
                      const meta = subskillMeta[skill];
                      const SkillIcon = meta?.icon ?? BadgeCheck;

                      return (
                        <span
                          key={`${skill}-${index}`}
                          className="inline-flex h-9 min-w-9 items-center justify-center rounded-md border border-accent/18 bg-white/70 px-2 text-ink shadow-raised-sm dark:bg-white/[0.055] dark:text-paper"
                          title={skill}
                        >
                          <SkillIcon
                            size={18}
                            className={meta?.iconClassName ?? "text-accent"}
                          />
                        </span>
                      );
                    },
                  )}
                </motion.div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="premium-card glass-panel mt-8 w-full rounded-lg p-4 text-left sm:p-5 lg:hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-eyebrow-wide text-ink/68 dark:text-paper/45">
                  Profile Snapshot
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold text-ink dark:text-paper sm:text-2xl">
                  AI-Assisted Software Engineer
                </h3>
              </div>
              <span className="rounded-md border border-accent/20 bg-accent/12 px-3 py-1 text-xs font-semibold uppercase tracking-caps text-accent">
                Available
              </span>
            </div>
            <div className="mt-4 grid gap-3 text-sm text-ink/86 dark:text-paper/72">
              <div className="flex items-center gap-3">
                <BadgeCheck size={16} className="text-accent" />
                Backend engineering with Java and Spring Boot
              </div>
              <div className="flex items-center gap-3">
                <Layers3 size={16} className="text-accent" />
                React interfaces with practical UI states
              </div>
              <div className="flex items-center gap-3">
                <Cloud size={16} className="text-accent" />
                AWS, SQL, and industrial software workflows
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-accent" />
                Pune, Maharashtra
              </div>
            </div>
          </motion.div>
        </Reveal>

        <Reveal
          as="div"
          amount={0.15}
          eager
          className="relative z-10 order-1 lg:order-2"
        >
          <motion.div
            variants={itemVariants}
            className="relative mx-auto flex w-full max-w-[32rem] flex-col items-center justify-center py-2 text-center lg:max-w-[30rem] xl:max-w-[32rem]"
          >
            <div className="pointer-events-none absolute inset-x-0 top-2 z-0 hidden h-[19rem] sm:top-4 sm:h-[24rem]">
              {heroTechItems.map((item, index) => {
                const meta = heroPillMeta[item];
                const FloatingIcon = meta?.icon ?? BadgeCheck;
                const positions = [
                  "-left-1 top-10 sm:left-2 sm:top-10",
                  "-right-1 top-16 sm:right-4 sm:top-20",
                  "left-1 bottom-14 sm:left-0 sm:bottom-24",
                  "right-2 bottom-10 sm:right-8 sm:bottom-14",
                  "left-1/2 top-1 -translate-x-1/2",
                ];

                return (
                  <motion.span
                    key={item}
                    className={`hero-floating-badge absolute ${positions[index]} inline-flex h-9 w-9 items-center justify-center rounded-lg border border-accent/18 bg-white/75 text-accent shadow-raised dark:bg-black/35 sm:h-11 sm:w-11 sm:bg-white/70 sm:dark:bg-white/[0.06] ${shouldDisableHeroBlur ? "" : "backdrop-blur-md"}`}
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            y: [0, index % 2 === 0 ? -8 : 8, 0],
                            rotate: [0, index % 2 === 0 ? 3 : -3, 0],
                          }
                    }
                    transition={{
                      duration: 4.2 + index * 0.35,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    whileHover={reduceMotion ? undefined : { y: -4, rotate: 2 }}
                  >
                    <FloatingIcon
                      size={16}
                      className={meta?.iconClassName ?? "text-accent"}
                    />
                  </motion.span>
                );
              })}
            </div>
            <motion.div
              className="hero-photo-frame relative z-10 mx-auto flex aspect-square w-full max-w-[20rem] items-end justify-center sm:max-w-[23rem] md:max-w-[26rem] lg:max-w-[27rem] xl:max-w-[29rem]"
              initial={{ opacity: 0, scale: 0.94, y: -12 }}
              animate={
                reduceMotion
                  ? { opacity: 1, scale: 1, y: -10 }
                  : {
                      opacity: 1,
                      scale: 1,
                      y: [-10, -16, -10],
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0.45, delay: 0.1 }
                  : {
                      opacity: { duration: 0.45, delay: 0.1 },
                      scale: { duration: 0.45, delay: 0.1 },
                      y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
                    }
              }
            >
              <img
                src={heroImage.src}
                srcSet={heroImage.srcSet}
                sizes="(min-width: 1024px) 448px, 80vw"
                width="896"
                height="1243"
                fetchPriority="high"
                decoding="async"
                alt="Shivam Pisal"
                className="relative z-10 h-full w-full object-contain object-bottom opacity-95 drop-shadow-photo"
              />
            </motion.div>

            <div className="premium-card glass-panel absolute -bottom-2 left-1/2 z-20 hidden w-[min(98%,29rem)] -translate-x-1/2 rounded-lg p-3 text-left shadow-float sm:p-4 lg:block">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-eyebrow uppercase tracking-eyebrow text-ink/68 dark:text-paper/45">
                    Profile Snapshot
                  </p>
                  <h3 className="mt-1.5 font-heading text-lg font-semibold text-ink dark:text-paper sm:text-xl">
                    AI-Assisted Software Engineer
                  </h3>
                </div>
                <span className="rounded-md border border-accent/20 bg-accent/12 px-3 py-1 text-eyebrow font-semibold uppercase tracking-label text-accent">
                  Available
                </span>
              </div>
              <div className="mt-3 grid gap-2 text-xs leading-5 text-ink/86 dark:text-paper/72 xl:text-sm">
                <div className="flex items-center gap-3">
                  <BadgeCheck size={16} className="text-accent" />
                  Backend engineering with Java and Spring Boot
                </div>
                <div className="flex items-center gap-3">
                  <Layers3 size={16} className="text-accent" />
                  React interfaces with practical UI states
                </div>
                <div className="flex items-center gap-3">
                  <Cloud size={16} className="text-accent" />
                  AWS, SQL, and industrial software workflows
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-accent" />
                  Pune, Maharashtra
                </div>
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

export default HeroSection;
