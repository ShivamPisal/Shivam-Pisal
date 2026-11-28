import { m as motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal, { itemVariants } from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { TimelineRow } from "./ExperienceSection";
import { educationTimeline, experienceTimeline } from "../data/portfolioData";

const dash = (period) => period.replace(" - ", " — ");

function CertificateLink({ href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link mt-4 inline-flex items-center gap-1.5 text-sm font-medium"
    >
      <span className="link-underline">View certificate</span>
      <ArrowUpRight
        size={15}
        aria-hidden="true"
        className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
      />
    </a>
  );
}

// "about" id kept so existing links (/#about) still work.
function JourneySection() {
  return (
    <Reveal
      as="section"
      id="about"
      amount={0.05}
      className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 md:py-24 lg:px-12"
    >
      <SectionHeader
        number="04"
        label="Education & certifications"
        title="A practical path across software, cloud, and AI workflows."
      />

      <motion.h3 variants={itemVariants} className="label mt-14 text-muted md:mt-20">
        Education
      </motion.h3>
      <ol className="mt-4">
        {educationTimeline.map((item) => (
          <TimelineRow key={item.title} headingLevel={4} period={dash(item.period)} title={item.title} org={item.org} details={item.details} />
        ))}
      </ol>

      <motion.h3 variants={itemVariants} className="label mt-14 text-muted md:mt-20">
        Certifications & courses
      </motion.h3>
      <ol className="mt-4">
        {experienceTimeline.map((item) => (
          <TimelineRow
            key={item.title}
            headingLevel={4}
            period={dash(item.period)}
            title={item.title}
            org={item.org}
            details={item.details}
            link={item.certificateUrl ? <CertificateLink href={item.certificateUrl} /> : null}
          />
        ))}
      </ol>
    </Reveal>
  );
}

export default JourneySection;
