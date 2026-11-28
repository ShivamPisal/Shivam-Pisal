import { m as motion, useReducedMotion } from "framer-motion";

export const sectionVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.78,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.12,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
};

const reducedSectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.2,
      staggerChildren: 0.04,
    },
  },
};

const reducedItemVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2 },
  },
};

function Reveal({
  as = "section",
  id,
  className = "",
  children,
  amount = 0.2,
  eager = false,
}) {
  const Component = motion[as];
  const reduceMotion = useReducedMotion();

  return (
    <Component
      id={id}
      variants={reduceMotion ? reducedSectionVariants : sectionVariants}
      initial="hidden"
      animate={eager ? "visible" : undefined}
      whileInView={eager ? undefined : "visible"}
      viewport={eager ? undefined : { once: true, amount }}
      className={className}
    >
      {children}
    </Component>
  );
}

export default Reveal;
export { reducedItemVariants };
