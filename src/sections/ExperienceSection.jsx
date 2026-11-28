import { m as motion } from "framer-motion";
import Reveal, { itemVariants } from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { workExperience } from "../data/portfolioData";

// Shared row layout for dated entries (experience, education, certifications).
export function TimelineRow({ period, title, org, details, link, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <motion.li
      variants={itemVariants}
      className="grid gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-8 md:py-10"
    >
      <p className="label pt-1 text-muted tabular-nums md:col-span-3">{period}</p>
      <div className="md:col-span-9 lg:col-span-7">
        <Heading className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</Heading>
        <p className="mt-1 text-base text-brand">{org}</p>
        {details && <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{details}</p>}
        {link}
      </div>
    </motion.li>
  );
}

function ExperienceSection() {
  return (
    <Reveal
      as="section"
      id="experience"
      amount={0.05}
      className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 md:py-24 lg:px-12"
    >
      <SectionHeader
        number="02"
        label="Experience"
        title="Building real-world software across full-stack, cloud, and industrial systems."
      />
      <ol className="mt-12 md:mt-16">
        {workExperience.map((item) => (
          <TimelineRow
            key={`${item.title}-${item.period}`}
            period={item.period.replace(" - ", " — ")}
            title={item.title}
            org={item.org}
            details={item.details}
          />
        ))}
      </ol>
    </Reveal>
  );
}

export default ExperienceSection;
