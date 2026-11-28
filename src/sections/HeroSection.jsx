import { m as motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Reveal, { heroItemVariants } from "../components/Reveal";
import { heroImage, resumeFile } from "../data/sectionMeta";

const facts = [
  { term: "Now", detail: "Software Engineer at CloudTrim Technologies, since Mar 2026" },
  { term: "Focus", detail: "Backend systems, cloud workflows, industrial software" },
  {
    term: "Stack",
    detail: "Java · Spring Boot · React · AWS · SQL Server · Docker · PLC / OPC UA",
  },
];

function HeroSection() {
  return (
    <Reveal
      as="section"
      id="hero"
      eager
      className="mx-auto max-w-[90rem] px-5 pb-16 pt-24 sm:px-8 md:pt-28 lg:px-12 lg:pb-24"
    >
      {/* Status row */}
      <motion.div
        variants={heroItemVariants}
        className="label flex flex-wrap items-center gap-x-8 gap-y-2 text-muted"
      >
        <span>Software Engineer — CloudTrim Technologies</span>
        <span>Pune, India</span>
        <span className="inline-flex items-center gap-2 text-fg">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Open to opportunities
        </span>
      </motion.div>

      {/* Name, with the photo beside it on desktop */}
      <div className="mt-8 md:mt-10 lg:grid lg:grid-cols-12 lg:items-end lg:gap-8">
        <motion.h1
          variants={heroItemVariants}
          className="text-display font-bold tracking-display lg:col-span-8"
        >
          Shivam
          <br />
          Pisal<span className="text-brand">.</span>
        </motion.h1>
        <motion.figure
          variants={heroItemVariants}
          className="relative mt-10 w-full max-w-[15rem] overflow-hidden rounded-lg bg-surface sm:max-w-xs lg:col-span-4 lg:mt-0 lg:max-w-none lg:justify-self-end"
        >
          <img
            src={heroImage.src}
            srcSet={heroImage.srcSet}
            sizes="(min-width: 1440px) 400px, (min-width: 1024px) 28vw, (min-width: 640px) 448px, 90vw"
            width="896"
            height="1243"
            fetchPriority="high"
            decoding="async"
            alt="Shivam Pisal"
            className="mx-auto block aspect-[4/5] h-auto w-full object-contain object-bottom"
          />
        </motion.figure>
      </div>

      <div className="mt-10 grid gap-10 border-t border-line pt-8 md:mt-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <motion.p
            variants={heroItemVariants}
            className="max-w-2xl text-lead font-medium tracking-tight text-balance"
          >
            AI-assisted software engineer building clean software for{" "}
            <span className="text-brand">web, cloud, and industry</span>.
          </motion.p>
          <motion.p
            variants={heroItemVariants}
            className="mt-5 max-w-xl text-base leading-7 text-muted"
          >
            1+ year building full-stack, cloud, and industrial software with Java, Spring Boot,
            React, SQL, and AWS. I use AI-assisted tools like Cursor, Codex, and Claude to move
            faster on development, debugging, and real-world problem solving.
          </motion.p>

          <motion.div variants={heroItemVariants} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              Selected work
              <ArrowDown
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-y-0.5"
              />
            </a>
            <a
              href={resumeFile}
              download="Shivam-Pisal-Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium transition-colors hover:border-fg"
            >
              Download résumé
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </motion.div>
        </div>

        <motion.dl
          variants={heroItemVariants}
          className="grid gap-6 text-sm sm:grid-cols-3 lg:col-span-4 lg:col-start-9 lg:grid-cols-1 lg:gap-5"
        >
          {facts.map(({ term, detail }) => (
            <div key={term} className="border-t border-line pt-3">
              <dt className="label text-muted">{term}</dt>
              <dd className="mt-1.5 leading-6">{detail}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </Reveal>
  );
}

export default HeroSection;
