import { useState } from "react";
import { AnimatePresence, m as motion, useReducedMotion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  ExternalLink,
  Github,
  Layers2,
  Lock,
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
    : "interactive-ring btn-gradient-primary inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold uppercase tracking-label transition sm:w-auto";
  const secondaryClassName = compact
    ? "interactive-ring btn-soft-accent inline-flex w-full items-center justify-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold uppercase transition sm:w-auto"
    : "interactive-ring btn-soft-accent inline-flex w-full items-center justify-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold uppercase tracking-label transition sm:w-auto";

  // A link like github.com/<user>/<repo> is real source; github.com/<user> is only the profile.
  const isRepoLink = new URL(project.github).pathname.split("/").filter(Boolean).length >= 2;
  const unavailableNote =
    project.projectType === "Company" ? "Company project · code is private" : "No live demo yet";

  return (
    <div className="mt-auto pt-8">
      <div className="flex flex-wrap gap-3">
        {hasDemo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClassName}
          >
            <ExternalLink size={17} aria-hidden="true" />
            Live Demo
          </a>
        )}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={hasDemo ? secondaryClassName : buttonClassName}
        >
          <Github size={17} aria-hidden="true" />
          {isRepoLink ? "Source Code" : "GitHub Profile"}
        </a>
      </div>
      {!hasDemo && (
        <p className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-caps text-ink/55 dark:text-paper/50">
          <Lock size={13} aria-hidden="true" />
          {unavailableNote}
        </p>
      )}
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
  const featuredProject = projects.find((project) => project.featured);
  // The featured project already has the large card above; don't repeat it under "All".
  const visibleProjects =
    projectFilter === "All"
      ? filteredProjects.filter((project) => project !== featuredProject)
      : filteredProjects;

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
          className="group premium-card animated-border glass-panel mb-8 grid overflow-hidden rounded-lg border border-accent/20 shadow-float lg:grid-cols-[0.82fr_1.18fr]"
        >
          <div className="project-preview-panel relative min-h-[15rem] overflow-hidden p-4 text-ink dark:text-paper sm:p-5">
            <div className="absolute inset-0 soft-grid opacity-20" />
            <div className="absolute inset-0 bg-sheen-featured" />
            <motion.div
              className="absolute -left-20 top-12 h-40 w-40 rounded-full border border-accent/20"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            />
            <div className="relative flex h-full flex-col">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/18 px-3 py-1 text-xs font-semibold uppercase text-accent-soft">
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
                <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.075] p-3 shadow-deep backdrop-blur-sm">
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
                    <div className="relative min-h-[10rem] overflow-hidden rounded-md border border-white/10 bg-glass-tile p-3">
                      <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-slate-300/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-micro font-semibold uppercase text-accent-soft">
                          {featuredProject.title}
                        </span>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
                        <div className="rounded-lg border border-white/10 bg-black/18 p-3">
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-accent/20 bg-accent/12">
                            <ShieldCheck size={18} className="text-accent" />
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
                              <BadgeCheck size={15} className="text-accent" />
                              {metric}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {featuredProject.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-micro font-semibold uppercase text-white/58"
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
                <p className="text-eyebrow font-bold uppercase text-accent">
                  Priority project
                </p>
                <h3 className="mt-2 font-heading text-3xl font-semibold text-ink dark:text-paper md:text-4xl">
                  {featuredProject.title}
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-semibold uppercase text-accent">
                <ShieldCheck size={14} />
                Case Study
              </span>
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-6 text-ink/72 dark:text-paper/74 md:text-base md:leading-7">
              {featuredProject.summary}
            </p>

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {featuredProject.metrics.map((metric) => (
                <div
                  key={metric}
                  className="premium-card rounded-lg border border-accent/16 bg-white/55 p-2.5 text-xs font-semibold text-ink/78 dark:bg-white/[0.04] dark:text-paper/76"
                >
                  <BadgeCheck size={13} className="mb-1.5 text-accent" />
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
                    className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-semibold uppercase text-accent"
                  >
                    <TechIcon
                      size={13}
                      className={meta?.iconClassName ?? "text-accent"}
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
              className={`interactive-ring rounded-md border px-5 py-3 text-sm font-semibold uppercase tracking-caps transition focus-ring ${
                projectFilter === filter
                  ? "border-accent bg-ink text-paper dark:bg-paper dark:text-ink"
                  : "border-accent/20 bg-white/35 text-ink hover:border-accent/45 dark:bg-white/[0.03] dark:text-paper"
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
        <AnimatePresence mode="popLayout" initial={false}>
        {visibleProjects.map((project, index) => (
          <motion.article
            key={project.title}
            layout={!reduceMotion}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
            transition={{ duration: 0.32, ease: smoothEase, layout: { duration: 0.4, ease: smoothEase } }}
            whileHover={reduceMotion ? undefined : { y: -8 }}
            className={`group premium-card animated-border glass-panel flex h-full flex-col overflow-hidden rounded-lg border border-accent/20 shadow-raised transition-transform duration-300 lg:min-h-[44rem] ${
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
            <div className="relative overflow-hidden border-b border-accent/12 p-6">
              <div className="absolute inset-0 bg-sheen-card" />
              <div className="project-preview-panel relative flex min-h-[20rem] flex-1 flex-col rounded-lg p-4 text-ink dark:text-paper">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.featured && (
                      <span className="rounded-full border border-accent/25 bg-accent/18 px-3 py-1 text-eyebrow font-semibold uppercase tracking-caps text-accent-soft">
                        Featured
                      </span>
                    )}
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-eyebrow font-semibold uppercase tracking-caps text-accent-soft">
                      <span className="inline-flex items-center gap-1.5">
                        {(() => {
                          const CategoryIcon =
                            projectFilterMeta[project.category]?.icon ?? Layers2;

                          return (
                            <CategoryIcon
                              size={12}
                              className={
                                projectFilterMeta[project.category]?.iconClassName ??
                                "text-accent-soft"
                              }
                            />
                          );
                        })()}
                        {project.category}
                      </span>
                    </span>
                  </div>
                  <span className="text-xs uppercase tracking-eyebrow text-white/45">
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
                        <div className="flex h-full items-center justify-center text-sm uppercase tracking-eyebrow text-white/38">
                          Demo Preview
                        </div>
                      )}
                    </div>
                    <div className="p-3.5">
                      <p className="text-xs uppercase tracking-caps text-white/45">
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
                  <p className="text-eyebrow uppercase tracking-eyebrow text-accent">
                    {project.featured
                      ? "Priority project"
                      : "Selected project"}
                  </p>
                  <h3 className="mt-3 font-heading text-3xl font-semibold text-ink dark:text-paper">
                    {project.title}
                  </h3>
                </div>
                <div className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-eyebrow font-semibold uppercase tracking-caps text-accent">
                  <span className="inline-flex items-center gap-1.5">
                    {(() => {
                      const CategoryIcon =
                        projectFilterMeta[project.category]?.icon ?? Layers2;

                      return (
                        <CategoryIcon
                          size={13}
                          className={
                            projectFilterMeta[project.category]?.iconClassName ??
                            "text-accent"
                          }
                        />
                      );
                    })()}
                    {project.category}
                  </span>
                </div>
              </div>
              <div className={`mt-4 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-eyebrow font-bold uppercase tracking-caps ${projectType.detailClassName}`}>
                <ProjectTypeIcon size={13} />
                {projectType.label}
              </div>

              <p className="mt-5 text-sm leading-7 text-ink/70 dark:text-paper/72 md:text-base">
                {project.problem}
              </p>
              <p className="mt-4 text-sm leading-7 text-ink/72 dark:text-paper/74 md:text-base">
                <span className="font-semibold text-ink dark:text-paper">
                  Solution:
                </span>{" "}
                {project.solution}
              </p>

              <div className="mt-5 rounded-lg border border-accent/16 bg-white/55 p-4 dark:bg-white/[0.03]">
                <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-steel dark:text-accent">
                  Outcomes
                </p>
                <div className="mt-3 space-y-2">
                  {project.outcomes.map((outcome) => (
                    <p
                      key={outcome}
                      className="text-sm leading-6 text-ink/82 dark:text-paper/74"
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
                      className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-label text-accent transition hover:-translate-y-0.5 hover:border-accent/40"
                    >
                      <TechIcon
                        size={13}
                        className={meta?.iconClassName ?? "text-accent"}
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
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default ProjectsSection;
