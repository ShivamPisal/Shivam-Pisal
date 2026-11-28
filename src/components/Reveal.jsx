import { m as motion, useReducedMotion } from "framer-motion";
import { duration, smoothEase, stagger } from "../utils/motion";

export const sectionVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.slow,
      ease: smoothEase,
      staggerChildren: stagger,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow * 0.8, ease: smoothEase },
  },
};

// Above-the-fold (eager) content must not start invisible: the prerendered HTML
// should show it immediately, and opacity: 0 would delay LCP until JS loads.
// So the hero only slides; it never fades.
const eagerSectionVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: stagger } },
};

export const heroItemVariants = {
  hidden: { y: 18 },
  visible: { y: 0, transition: { duration: duration.slow, ease: smoothEase } },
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
      variants={eager ? eagerSectionVariants : reduceMotion ? reducedSectionVariants : sectionVariants}
      initial={eager && reduceMotion ? false : "hidden"}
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
