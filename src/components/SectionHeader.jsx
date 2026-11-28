import { m as motion } from "framer-motion";
import { itemVariants } from "./Reveal";

// Editorial section opener: hairline rule, "(02)  Experience" label, big headline,
// optional intro on the right (desktop) or below (mobile).
function SectionHeader({ number, label, title, intro, id }) {
  return (
    <motion.header variants={itemVariants} className="border-t border-line pt-5">
      <p className="label flex gap-6 text-muted">
        <span className="tabular-nums">({number})</span>
        <span>{label}</span>
      </p>
      <div className="mt-8 grid gap-6 md:mt-12 lg:grid-cols-12 lg:items-end">
        <h2
          id={id}
          className="text-headline font-semibold tracking-headline text-balance lg:col-span-8"
        >
          {title}
        </h2>
        {intro && (
          <p className="max-w-md text-base leading-7 text-muted lg:col-span-4 lg:justify-self-end">
            {intro}
          </p>
        )}
      </div>
    </motion.header>
  );
}

export default SectionHeader;
