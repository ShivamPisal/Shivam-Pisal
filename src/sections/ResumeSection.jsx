import { m as motion } from "framer-motion";
import { Download, FileSearch } from "lucide-react";
import { resumeFile } from "../data/sectionMeta";
import SectionTitle from "../components/SectionTitle";
import Reveal, { itemVariants } from "../components/Reveal";

function ResumeSection() {
  return (
    <Reveal
      id="resume"
      className="section-shell surface-soft animated-border relative overflow-hidden rounded-lg px-4 py-10 sm:px-6 md:py-16 lg:px-10"
    >
      <div className="section-aurora" />
      <div className="glass-panel absolute inset-0 -z-10 rounded-lg" />
      <SectionTitle
        eyebrow="Resume"
        title="A focused overview of my projects, skills, and experience"
        subtitle="Preview my resume directly on the page or download the PDF for a concise summary of my software engineering background."
      />
      <motion.div
        variants={itemVariants}
        className="premium-card overflow-hidden rounded-lg border border-accent/16 bg-white/35 p-4 shadow-float dark:bg-white/[0.03] md:p-6"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-eyebrow uppercase tracking-eyebrow text-accent dark:text-accent-soft">
              Document preview
            </p>
            <h3 className="mt-2 font-heading text-2xl font-semibold text-ink dark:text-paper">
              Resume PDF
            </h3>
          </div>
          <a
            href={resumeFile}
            download="Shivam-Pisal-Resume.pdf"
            className="interactive-ring btn-gradient-primary inline-flex w-full items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold uppercase tracking-label transition sm:w-auto"
          >
            <Download size={18} />
            Download
          </a>
        </div>

        <div className="rounded-lg border border-accent/16 bg-white/45 p-5 text-center dark:bg-white/[0.03] md:hidden">
          <FileSearch
            size={28}
            className="mx-auto text-accent"
            strokeWidth={1.7}
          />
          <p className="mt-3 font-heading text-xl font-semibold text-ink dark:text-paper">
            Resume PDF
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-ink/68 dark:text-paper/68">
            Preview is available on larger screens. Download the PDF for the
            full overview.
          </p>
        </div>

        <iframe
          src={resumeFile}
          title="Resume Preview"
          loading="lazy"
          className="hidden h-[520px] w-full rounded-lg border border-accent/18 bg-white md:block md:h-[620px]"
        />
      </motion.div>
    </Reveal>
  );
}

export default ResumeSection;
