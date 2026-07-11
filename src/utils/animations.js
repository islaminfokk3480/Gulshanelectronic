// ─────────────────────────────────────────────
// Premium Animation Variants — Gulshan Electronics
// ─────────────────────────────────────────────

// Page-level transition
export const pageTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export const pageTransitionConfig = {
  duration: 0.4,
  ease: [0.16, 1, 0.3, 1],
};

// Fade variants
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export const fadeInDown = {
  hidden: { opacity: 0, y: -24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export const fadeInLeft = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export const fadeInRight = {
  hidden: { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

// Scale variants
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export const scaleInBounce = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 350, damping: 22 } },
};

// Stagger container
export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

// Stagger item (used inside staggerContainer)
export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export const staggerItemLeft = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

// Card hover
export const cardHover = {
  rest: { y: 0, boxShadow: 'var(--shadow-sm)' },
  hover: {
    y: -6,
    boxShadow: '0 24px 60px rgba(0,0,0,0.12), 0 0 30px var(--accent-glow)',
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
};

// Button tap
export const buttonTap = { scale: 0.97 };
export const buttonHover = { scale: 1.03 };

// Text reveal — character by character
export const textRevealContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.025 } },
};
export const textRevealChar = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

// Image reveal
export const imageReveal = {
  hidden: { opacity: 0, scale: 1.06 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

// Slide in from bottom (modal / panel)
export const slideUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: 20, transition: { duration: 0.3 } },
};

// Access denied shake
export const accessDeniedShake = {
  x: [0, -14, 14, -10, 10, -6, 6, -2, 2, 0],
  transition: { duration: 0.55, ease: 'easeInOut' },
};

// Float (for decorative elements)
export const floatAnimation = {
  y: [0, -12, 0],
  transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
};

// Rotate pulse (badge / icon)
export const rotatePulse = {
  rotate: [0, 5, -5, 0],
  transition: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
};

// Viewport defaults
export const viewportOnce = { once: true, margin: '-60px' };
