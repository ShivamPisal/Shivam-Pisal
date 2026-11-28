import { m as motion } from "framer-motion";
import Reveal, { itemVariants } from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { skillCategories } from "../data/portfolioData";

// Flatten each category's groups into one de-duplicated list.
const columns = skillCategories.map(({ category, skills }) => ({
  category,
  items: [...new Set(skills.flatMap((group) => group.subskills))],
}));

function SkillsSection() {
  return (
    <Reveal
      as="section"
      id="skills"
      amount={0.1}
      className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 md:py-24 lg:px-12"
    >
      <SectionHeader
        number="03"
        label="Skills"
        title="The tools I reach for."
        intro="Languages, frameworks, cloud services, industrial systems and AI-assisted workflows I use while building software."
      />
      <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-5">
        {columns.map(({ category, items }) => (
          <motion.div key={category} variants={itemVariants} className="border-t border-line pt-5">
            <h3 className="label text-brand">{category}</h3>
            <ul className="mt-5 space-y-2.5">
              {items.map((item) => (
                <li key={item} className="text-lg tracking-tight">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Reveal>
  );
}

export default SkillsSection;
