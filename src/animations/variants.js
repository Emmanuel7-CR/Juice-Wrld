/**
 * animations/variants.js
 * ─────────────────────────────────────────────────────────────────
 * Centralized Framer Motion variant definitions.
 * All components and pages import from here — no animation logic
 * should be defined inline in component files.
 *
 * Duration and easing values mirror the CSS token system in tokens.css.
 * ─────────────────────────────────────────────────────────────────
 */

/* ── Shared easing presets ────────────────────────────────────── */
export const ease = {
  out:    [0.16, 1, 0.3, 1],
  inOut:  [0.45, 0, 0.55, 1],
  spring: [0.34, 1.56, 0.64, 1],
  smooth: [0.25, 0.46, 0.45, 0.94],
};

/* ── Duration constants (seconds) ────────────────────────────── */
export const duration = {
  fast:   0.15,
  base:   0.25,
  slow:   0.4,
  slower: 0.55,
};

/* ══════════════════════════════════════════════════════════════
   PAGE-LEVEL VARIANTS
   Used for top-level page entrance transitions.
══════════════════════════════════════════════════════════════ */

/** Full page fade + slide up on enter */
export const pageVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slower, ease: ease.out },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: duration.slow, ease: ease.inOut },
  },
};

/** Container that staggers its children in */
export const staggerContainer = (stagger = 0.1, delayChildren = 0) => ({
  hidden:  {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/* ══════════════════════════════════════════════════════════════
   ELEMENT ENTRANCE VARIANTS
   Composable entrance animations for individual elements.
══════════════════════════════════════════════════════════════ */

/** Fade up — default entrance for most elements */
export const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slower, ease: ease.out },
  },
};

/** Fade down — for elements entering from above */
export const fadeDown = {
  hidden:  { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slower, ease: ease.out },
  },
};

/** Fade in — pure opacity, no translation */
export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.slow, ease: ease.smooth },
  },
};

/** Fade left — for sidebar or right-anchored elements */
export const fadeLeft = {
  hidden:  { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.slower, ease: ease.out },
  },
};

/** Fade right — for timeline spine items */
export const fadeRight = {
  hidden:  { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.slower, ease: ease.out },
  },
};

/** Scale up from slightly smaller */
export const scaleUp = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.slow, ease: ease.spring },
  },
};

/* ══════════════════════════════════════════════════════════════
   STAGGERED CHILD VARIANTS
   Pair with staggerContainer on the parent.
══════════════════════════════════════════════════════════════ */

/** Standard stagger child — fade up */
export const staggerChild = {
  hidden:  { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slower, ease: ease.out },
  },
};

/** Index-aware stagger — pass index as `custom` prop to TimelineItem, AlbumCard, etc. */
export const indexedFadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.slower,
      ease: ease.out,
      delay: i * 0.08,
    },
  }),
};

export const indexedFadeRight = {
  hidden: { opacity: 0, x: -20 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: duration.slow,
      ease: ease.out,
      delay: i * 0.08,
    },
  }),
};

export const indexedFadeLeft = {
  hidden: { opacity: 0, x: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: duration.slow,
      ease: ease.out,
      delay: i * 0.1,
    },
  }),
};

/* ══════════════════════════════════════════════════════════════
   NAVBAR VARIANTS
══════════════════════════════════════════════════════════════ */

export const navbarVariants = {
  hidden:  { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: ease.out },
  },
};

/** Stagger nav links in on mount */
export const navLinkContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
};

export const navLinkItem = {
  hidden:  { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: ease.out },
  },
};

/** Mobile menu slide down */
export const mobileMenuVariants = {
  hidden: {
    opacity: 0,
    height: 0,
    transition: { duration: duration.base, ease: ease.inOut },
  },
  visible: {
    opacity: 1,
    height: 'auto',
    transition: { duration: duration.slow, ease: ease.out },
  },
};

/* ══════════════════════════════════════════════════════════════
   COMPONENT VARIANTS
══════════════════════════════════════════════════════════════ */

/** Section wrapper — scroll-triggered */
export const sectionVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slower, ease: ease.out },
  },
};

/** Card hover — scale up slightly */
export const cardHover = {
  rest:  { scale: 1,    transition: { duration: duration.base, ease: ease.smooth } },
  hover: { scale: 1.03, transition: { duration: duration.slow, ease: ease.out   } },
};

/** Card art inner scale on hover (passed through parent animate) */
export const cardArtHover = {
  rest:  { scale: 1,    transition: { duration: duration.slow,  ease: ease.smooth } },
  hover: { scale: 1.06, transition: { duration: duration.slower, ease: ease.out  } },
};

/* ══════════════════════════════════════════════════════════════
   MODAL & OVERLAY VARIANTS
══════════════════════════════════════════════════════════════ */

export const backdropVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: duration.base } },
  exit:    { opacity: 0, transition: { duration: duration.fast } },
};

export const modalVariants = {
  hidden:  { opacity: 0, scale: 0.94, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: duration.slow, ease: ease.out },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 12,
    transition: { duration: duration.base, ease: ease.inOut },
  },
};

/* ══════════════════════════════════════════════════════════════
   PLAYER VARIANTS
══════════════════════════════════════════════════════════════ */

export const playerVariants = {
  hidden:  { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: ease.spring },
  },
  exit: {
    opacity: 0,
    y: 48,
    transition: { duration: duration.base, ease: ease.inOut },
  },
};

/* ══════════════════════════════════════════════════════════════
   HERO VARIANTS
══════════════════════════════════════════════════════════════ */

export const heroContainer = staggerContainer(0.12, 0.05);

export const heroTitle = {
  hidden:  { opacity: 0, y: 48, skewY: 2 },
  visible: {
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: { duration: 0.65, ease: ease.out },
  },
};

export const heroSubtle = {
  hidden:  { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slower, ease: ease.smooth },
  },
};
