import { useState } from "react";
import { m as motion, useReducedMotion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  ExternalLink,
  Github,
  Layers2,
  ShieldCheck,
} from "lucide-react";
import { projects } from "../data/portfolioData";
import {
  projectFilters,
  smoothEase,
  projectFilterMeta,
  projectTypeMeta,
  projectTechMeta,
} from "../data/sectionMeta";
import SectionTitle from "../components/SectionTitle";
import Reveal, { itemVariants } from "../components/Reveal";

function ProjectActions({ project, compact = false }) {
  const hasDemo = project.demo && project.demo !== "#";
  const buttonClassName = compact
    ? "interactive-ring animated-border btn-gradient-primary inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold uppercase transition sm:w-auto"
    : "interactive-ring btn-gradient-primary inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] transition sm:w-auto";
  const secondaryClassName = compact
    ? "interactive-ring btn-soft-accent inline-flex w-full items-center justify-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold uppercase transition sm:w-auto"
    : "interactive-ring btn-soft-accent inline-flex w-full items-center justify-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] transition sm:w-auto";

  return (
    <div className="mt-auto flex flex-wrap gap-3 pt-8">
      {hasDemo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          className={buttonClassName}
        >
          <ExternalLink size={17} />
          Live Demo
        </a>
      ) : (
        <span
          className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-md border border-metallic-gold/18 bg-white/45 px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-vintage-dark/52 dark:bg-white/[0.035] dark:text-vintage-base/48 sm:w-auto"
          aria-disabled="true"
        >
          <ExternalLink size={17} />
          Demo Unavailable
        </span>
      )}
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className={secondaryClassName}
      >
        <Github size={17} />
        Source Code
      </a>
    </div>
  );
}

function ProjectsSection() {
  const reduceMotion = useReducedMotion();
  const [projectFilter, setProjectFilter] = useState("All");
  const filteredProjects =
    projectFilter === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.category.toLowerCase() === projectFilter.toLowerCase(),
        );
  const visibleProjects = filteredProjects;
  const featuredProject = projects.find((project) => project.featured);

  return (
    <Reveal
      id="projects"
      amount={0.03}
      className="section-shell surface-muted animated-border relative overflow-hidden rounded-lg px-4 py-10 sm:px-6 md:py-16 lg:px-10"
    >
      <div className="section-aurora" />
      <div className="glass-panel absolute inset-0 -z-10 rounded-lg" />
      <SectionTitle
        eyebrow="Projects"
        title="Selected work across full-stack, cloud, industrial, and AI-assisted software"
        subtitle="Projects that show practical software development across production workflows, serverless systems, web applications, databases, and modern AI-assisted engineering."
      />

      {featuredProject && (
        <motion.article
          variants={itemVariants}
          whileHover={reduceMotion ? undefined : { y: -6 }}
          className="group premium-card animated-border glass-panel mb-8 grid overflow-hidden rounded-lg border border-metallic-gold/20 shadow-[0_22px_60px_rgba(30,20,12,0.12)] lg:grid-cols-[0.82fr_1.18fr]"
        >
          <div className="project-preview-panel relative min-h-[15rem] overflow-hidden p-4 text-vintage-dark dark:text-vintage-base sm:p-5">
            <div className="absolute inset-0 soft-grid opacity-20" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(124,110,230,0.2),transparent_42%),radial-gradient(circle_at_top_right,rgba(199,210,254,0.18),transparent_34%),linear-gradient(180deg,transparent,rgba(0,0,0,0.18))]" />
            <motion.div
              className="absolute -left-20 top-12 h-40 w-40 rounded-full border border-metallic-gold/20"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            />
            <div className="relative flex h-full flex-col">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-metallic-gold/25 bg-metallic-gold/18 px-3 py-1 text-xs font-semibold uppercase text-metallic-champagne">
                  <Award size={14} />
                  Featured Project
                </span>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase text-white/70">
                    {(() => {
                      const CategoryIcon =
                        projectFilterMeta[featuredProject.category]?.icon ?? Layers2;

                      return <CategoryIcon size={14} />;
                    })()}
                    {featuredProject.category}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase text-white/70">
                    <BriefcaseBusiness size={14} />
                    {featuredProject.projectType}
                  </span>
                </div>
              </div>

              <div className="mt-auto">
                <p className="mb-3 max-w-xl font-heading text-xl font-semibold leading-tight text-white sm:text-2xl">
                  {featuredProject.preview}
                </p>
                <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.075] p-3 shadow-[0_22px_56px_rgba(0,0,0,0.32)] backdrop-blur-sm">
                  {featuredProject.demoImage ? (
                    <div className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-md bg-white/90">
                      <img
                        src={featuredProject.demoImage.src}
                        srcSet={featuredProject.demoImage.srcSet}
                        sizes="(min-width: 1280px) 600px, (min-width: 1024px) 45vw, 92vw"
                        width="1600"
                        height="900"
                        loading="lazy"
                        decoding="async"
                        alt={featuredProject.demoImageAlt ?? `${featuredProject.title} demo preview`}
                        className="h-full w-full object-contain transition duration-700 group-hover:scale-[1.025]"
                      />
                    </div>
                  ) : (
                    <div className="relative min-h-[10rem] overflow-hidden rounded-md border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.025))] p-3">
                      <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-slate-300/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="rounded-full border border-metallic-gold/20 bg-metallic-gold/10 px-3 py-1 text-[0.65rem] font-semibold uppercase text-metallic-champagne">
                          {featuredProject.title}
                        </span>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
                        <div className="rounded-lg border border-white/10 bg-black/18 p-3">
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-metallic-gold/20 bg-metallic-gold/12">
                            <ShieldCheck size={18} className="text-metallic-gold" />
                          </div>
                          <p className="font-heading text-xl font-semibold text-white">
                            {featuredProject.category}
                          </p>
                          <p className="mt-2 text-xs leading-5 text-white/58">
                            {featuredProject.projectType} project preview
                          </p>
                        </div>

                        <div className="grid gap-2">
                          {featuredProject.metrics.map((metric) => (
                            <div
                              key={metric}
                              className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.055] px-3 py-2 text-sm font-semibold text-white/78"
                            >
                              <BadgeCheck size={15} className="text-metallic-gold" />
                              {metric}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {featuredProject.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[0.65rem] font-semibold uppercase text-white/58"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="relative p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[0.68rem] font-bold uppercase text-metallic-gold">
                  Priority project
                </p>
                <h3 className="mt-2 font-heading text-3xl font-semibold text-vintage-dark dark:text-vintage-base md:text-4xl">
                  {featuredProject.title}
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-metallic-gold/20 bg-metallic-gold/10 px-3 py-1.5 text-xs font-semibold uppercase text-metallic-gold">
                <ShieldCheck size={14} />
                Case Study
              </span>
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-6 text-vintage-dark/72 dark:text-vintage-base/74 md:text-base md:leading-7">
              {featuredProject.summary}
            </p>

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {featuredProject.metrics.map((metric) => (
                <div
                  key={metric}
                  className="premium-card rounded-lg border border-metallic-gold/16 bg-white/55 p-2.5 text-xs font-semibold text-vintage-dark/78 dark:bg-white/[0.04] dark:text-vintage-base/76"
                >
                  <BadgeCheck size={13} className="mb-1.5 text-metallic-gold" />
                  {metric}
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {featuredProject.tech.map((tech) => {
                const meta = projectTechMeta[tech];
                const TechIcon = meta?.icon ?? BadgeCheck;

                return (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-2 rounded-full border border-metallic-gold/20 bg-metallic-gold/10 px-3 py-1.5 text-xs font-semibold uppercase text-metallic-gold"
                  >
                    <TechIcon
                      size={13}
                      className={meta?.iconClassName ?? "text-metallic-gold"}
                    />
                    {tech}
                  </span>
                );
              })}
            </div>

            <ProjectActions project={featuredProject} compact />
          </div>
        </motion.article>
      )}

      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {projectFilters.map((filter) => {
          const meta = projectFilterMeta[filter];
          const FilterIcon = meta?.icon ?? Layers2;

          return (
            <button
              key={filter}
              onClick={() => setProjectFilter(filter)}
              className={`interactive-ring rounded-md border px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition focus-ring ${
                projectFilter === filter
                  ? "border-metallic-gold bg-vintage-dark text-vintage-base dark:bg-vintage-base dark:text-vintage-dark"
                  : "border-metallic-gold/20 bg-white/35 text-vintage-dark hover:border-metallic-gold/45 dark:bg-white/[0.03] dark:text-vintage-base"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <FilterIcon
                  size={16}
                  className={projectFilter === filter ? "" : meta?.iconClassName}
                />
                {filter}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: smoothEase }}
            whileHover={reduceMotion ? undefined : { y: -8 }}
            className={`group premium-card animated-border glass-panel flex h-full flex-col overflow-hidden rounded-lg border border-metallic-gold/20 shadow-[0_14px_34px_rgba(30,20,12,0.08)] transition-transform duration-300 lg:min-h-[44rem] ${
              visibleProjects.length % 2 === 1 && index === visibleProjects.length - 1
                ? "lg:col-span-2 lg:mx-auto lg:w-[calc(50%-1rem)]"
                : ""
            }`}
          >
            {(() => {
              const projectType = projectTypeMeta[project.projectType] ?? projectTypeMeta.Personal;
              const ProjectTypeIcon = projectType.icon;

              return (
                <>
            <div className="relative overflow-hidden border-b border-metallic-gold/12 p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(124,110,230,0.14),transparent_35%),linear-gradient(135deg,rgba(255,255,255,0.18),transparent_60%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(124,110,230,0.12),transparent_35%),linear-gradient(135deg,rgba(255,255,255,0.04),transparent_60%)]" />
              <div className="project-preview-panel relative flex min-h-[20rem] flex-1 flex-col rounded-lg p-4 text-vintage-dark dark:text-vintage-base">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.featured && (
                      <span className="rounded-full border border-metallic-gold/25 bg-metallic-gold/18 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-metallic-champagne">
                        Featured
                      </span>
                    )}
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-metallic-champagne">
                      <span className="inline-flex items-center gap-1.5">
                        {(() => {
                          const CategoryIcon =
                            projectFilterMeta[project.category]?.icon ?? Layers2;

                          return (
                            <CategoryIcon
                              size={12}
                              className={
                                projectFilterMeta[project.category]?.iconClassName ??
                                "text-metallic-champagne"
                              }
                            />
                          );
                        })()}
                        {project.category}
                      </span>
                    </span>
                  </div>
                  <span className="text-xs uppercase tracking-[0.22em] text-white/45">
                    Preview
                  </span>
                </div>
                <div className="grid flex-1 gap-3">
                  <div className="project-screenshot-card overflow-hidden rounded-lg">
                    <div className="project-screenshot-stage relative flex aspect-video items-center justify-center p-3 sm:p-4">
                      {project.demoImage ? (
                        <img
                          src={project.demoImage.src}
                          srcSet={project.demoImage.srcSet}
                          sizes="(min-width: 1280px) 400px, (min-width: 768px) 45vw, 92vw"
                          width="1600"
                          height="900"
                          loading="lazy"
                          decoding="async"
                          alt={project.demoImageAlt ?? `${project.title} demo preview`}
                          className="block h-full w-full rounded-md object-cover object-top transition duration-500 group-hover:scale-[1.01]"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm uppercase tracking-[0.24em] text-white/38">
                          Demo Preview
                        </div>
                      )}
                    </div>
                    <div className="p-3.5">
                      <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                        Concept
                      </p>
                      <p className="mt-3 font-heading text-2xl font-semibold text-white">
                        {project.preview}
                      </p>
                      <p className="mt-3 text-sm leading-6 text-white/68">
                        {project.summary}
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric}
                        className="rounded-lg border border-white/8 bg-white/5 px-4 py-3 text-sm text-white/75"
                      >
                        {metric}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6 md:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.24em] text-metallic-gold">
                    {project.featured
                      ? "Priority project"
                      : "Selected project"}
                  </p>
                  <h3 className="mt-3 font-heading text-3xl font-semibold text-vintage-dark dark:text-vintage-base">
                    {project.title}
                  </h3>
                </div>
                <div className="rounded-full border border-metallic-gold/20 bg-metallic-gold/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-metallic-gold">
                  <span className="inline-flex items-center gap-1.5">
                    {(() => {
                      const CategoryIcon =
                        projectFilterMeta[project.category]?.icon ?? Layers2;

                      return (
                        <CategoryIcon
                          size={13}
                          className={
                            projectFilterMeta[project.category]?.iconClassName ??
                            "text-metallic-gold"
                          }
                        />
                      );
                    })()}
                    {project.category}
                  </span>
                </div>
              </div>
              <div className={`mt-4 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] ${projectType.detailClassName}`}>
                <ProjectTypeIcon size={13} />
                {projectType.label}
              </div>

              <p className="mt-5 text-sm leading-7 text-vintage-dark/70 dark:text-vintage-base/72 md:text-base">
                {project.problem}
              </p>
              <p className="mt-4 text-sm leading-7 text-vintage-dark/72 dark:text-vintage-base/74 md:text-base">
                <span className="font-semibold text-vintage-dark dark:text-vintage-base">
                  Solution:
                </span>{" "}
                {project.solution}
              </p>

              <div className="mt-5 rounded-lg border border-metallic-gold/16 bg-white/55 p-4 dark:bg-white/[0.03]">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-metallic-copper dark:text-metallic-gold">
                  Outcomes
                </p>
                <div className="mt-3 space-y-2">
                  {project.outcomes.map((outcome) => (
                    <p
                      key={outcome}
                      className="text-sm leading-6 text-vintage-dark/82 dark:text-vintage-base/74"
                    >
                      {outcome}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => {
                  const meta = projectTechMeta[tech];
                  const TechIcon = meta?.icon ?? BadgeCheck;

                  return (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 rounded-full border border-metallic-gold/20 bg-metallic-gold/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-metallic-gold transition hover:-translate-y-0.5 hover:border-metallic-gold/40"
                    >
                      <TechIcon
                        size={13}
                        className={meta?.iconClassName ?? "text-metallic-gold"}
                      />
                      {tech}
                    </span>
                  );
                })}
              </div>

              <ProjectActions project={project} />
            </div>
                </>
              );
            })()}
          </motion.article>
        ))}
      </div>
    </Reveal>
  );
}

export default ProjectsSection;
