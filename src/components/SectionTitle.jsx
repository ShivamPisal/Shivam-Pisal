import { m as motion } from "framer-motion";
import { itemVariants } from "./Reveal";

function SectionTitle({
  eyebrow,
  title,
  subtitle,
  className = "",
  titleClassName = "",
  subtitleClassName = "",
}) {
  return (
    <motion.div
      variants={itemVariants}
      className={`mb-10 text-center md:mb-12 ${className}`}
    >
      <p className="mb-3 text-[0.72rem] font-bold uppercase text-metallic-copper dark:text-metallic-champagne">
        {eyebrow}
      </p>
      <h2 className={`mx-auto max-w-4xl text-balance font-heading text-[clamp(2rem,4.8vw,3.4rem)] font-bold leading-[1.08] text-vintage-dark dark:text-vintage-base ${titleClassName}`}>
        {title}
      </h2>
      <p className={`mx-auto mt-5 max-w-2xl text-pretty text-base leading-8 text-vintage-dark/74 dark:text-vintage-base/70 md:text-lg ${subtitleClassName}`}>
        {subtitle}
      </p>
      <motion.div
        className="metal-line-animated mx-auto mt-7 w-40"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.div>
  );
}

export default SectionTitle;
