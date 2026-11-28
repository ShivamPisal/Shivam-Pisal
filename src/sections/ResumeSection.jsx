import { m as motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Reveal, { itemVariants } from "../components/Reveal";
import { resumeFile } from "../data/sectionMeta";

function ResumeSection() {
  return (
    <Reveal
      as="section"
      id="resume"
      amount={0.2}
      className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 md:py-24 lg:px-12"
    >
      <motion.div
        variants={itemVariants}
        className="grid gap-10 rounded-lg bg-fg px-6 py-12 text-bg sm:px-10 md:py-16 lg:grid-cols-12 lg:items-end lg:px-14"
      >
        <div className="lg:col-span-8">
          <p className="label flex gap-6 opacity-70">
            <span className="tabular-nums">(05)</span>
            <span>Résumé</span>
          </p>
          <h2 className="mt-8 text-headline font-semibold tracking-headline text-balance">
            Everything on one page.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 opacity-75">
            Experience, projects, skills and education in a concise PDF: Java, Spring Boot,
            React, AWS, SQL and industrial systems.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <a
            href={resumeFile}
            download="Shivam-Pisal-Resume.pdf"
            className="group inline-flex items-center gap-2 rounded-full bg-bg px-6 py-3.5 text-sm font-medium text-fg transition-transform hover:-translate-y-0.5"
          >
            Download PDF
            <ArrowDown size={16} aria-hidden="true" className="transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href={resumeFile}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-bg/30 px-6 py-3.5 text-sm font-medium transition-colors hover:border-bg"
          >
            Open in new tab
            <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </motion.div>
    </Reveal>
  );
}

export default ResumeSection;
