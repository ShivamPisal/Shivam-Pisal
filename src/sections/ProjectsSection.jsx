import { m as motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import Reveal, { itemVariants } from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { projects } from "../data/portfolioData";

// A link like github.com/<user>/<repo> is real source; github.com/<user> is only the profile.
const isRepoLink = (url) => new URL(url).pathname.split("/").filter(Boolean).length >= 2;
const hasDemo = (project) => project.demo && project.demo !== "#";

function ExternalLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link inline-flex items-center gap-1.5 text-sm font-medium"
    >
      <span className="link-underline">{children}</span>
      <ArrowUpRight
        size={15}
        aria-hidden="true"
        className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
      />
    </a>
  );
}

function ProjectRow({ project, index }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <motion.article
      variants={itemVariants}
      className="group grid gap-8 border-t border-line py-10 md:py-14 lg:grid-cols-12 lg:gap-8"
    >
      <div className="lg:col-span-5">
        <p className="label flex flex-wrap gap-x-5 gap-y-1 text-muted">
          <span className="tabular-nums text-brand">{number}</span>
          <span>{project.category}</span>
          <span>{project.projectType === "Company" ? "Company project" : "Personal project"}</span>
        </p>
        <h3 className="mt-5 text-title font-semibold tracking-headline text-balance">{project.title}</h3>
        <p className="mt-4 max-w-lg text-base leading-7 text-muted">{project.summary}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded-full border border-line px-3 py-1 text-xs">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          {hasDemo(project) && <ExternalLink href={project.demo}>Live demo</ExternalLink>}
          <ExternalLink href={project.github}>
            {isRepoLink(project.github) ? "Source code" : "GitHub profile"}
          </ExternalLink>
          {!hasDemo(project) && project.projectType === "Company" && (
            <span className="text-sm text-muted">Code is private</span>
          )}
        </div>

        <details className="group/details mt-8 border-t border-line pt-4">
          <summary className="flex items-center justify-between text-sm font-medium">
            Read the case study
            <Plus
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-open/details:rotate-45"
            />
          </summary>
          <dl className="mt-5 space-y-5 text-sm leading-6">
            <div>
              <dt className="label text-muted">Problem</dt>
              <dd className="mt-1.5">{project.problem}</dd>
            </div>
            <div>
              <dt className="label text-muted">What I built</dt>
              <dd className="mt-1.5">{project.solution}</dd>
            </div>
            <div>
              <dt className="label text-muted">Outcomes</dt>
              <dd className="mt-1.5">
                <ul className="space-y-1.5">
                  {project.outcomes.map((outcome) => (
                    <li key={outcome} className="flex gap-3">
                      <span aria-hidden="true" className="text-brand">—</span>
                      {outcome}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </details>
      </div>

      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          <img
            src={project.demoImage.src}
            srcSet={project.demoImage.srcSet}
            sizes="(min-width: 1440px) 780px, (min-width: 1024px) 55vw, 92vw"
            width="1600"
            height="900"
            loading="lazy"
            decoding="async"
            alt={project.demoImageAlt ?? `${project.title} preview`}
            className="block aspect-video h-auto w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </div>
      </div>
    </motion.article>
  );
}

function ProjectsSection() {
  return (
    <Reveal
      as="section"
      id="projects"
      amount={0.02}
      className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 md:py-24 lg:px-12"
    >
      <SectionHeader
        number="01"
        label="Selected work"
        title="Software for factories, cloud, and the people who use it."
        intro="Production systems, serverless apps, AI assistants and web products. Each one solves a specific, practical problem."
      />
      <div className="mt-12 md:mt-16">
        {projects.map((project, index) => (
          <ProjectRow key={project.title} project={project} index={index} />
        ))}
      </div>
    </Reveal>
  );
}

export default ProjectsSection;
