// Shared Framer Motion variants. Every section uses the same fade+slide
// reveal, staggered when a list of children needs it. Reduced-motion users
// get opacity-only via <MotionConfig reducedMotion="user"> in App.jsx.

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export const stagger = (staggerChildren = 0.12, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

// Fires slightly before the section enters the viewport, once only.
export const viewport = { once: true, margin: '-80px' };
