// Motion tokens: use these instead of ad-hoc numbers so timing stays consistent.
// See DESIGN.md → Motion.

/** Default easing: fast start, soft landing. */
export const smoothEase = [0.22, 1, 0.36, 1];

/** Durations in seconds. */
export const duration = {
  fast: 0.15, // hovers, toggles
  base: 0.3, // small entrances, tab switches
  slow: 0.5, // section reveals
};

/** Delay between staggered children. */
export const stagger = 0.07;

/** Spring for hover lifts and layout moves. */
export const hoverSpring = { type: "spring", stiffness: 380, damping: 28 };
