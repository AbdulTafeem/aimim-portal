// lib/motion.ts
import type { Transition, Variants } from 'framer-motion';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
  mass: 0.85,
};

export const SPRING_SMOOTH: Transition = {
  type: 'spring',
  stiffness: 320,
  damping: 28,
  mass: 0.95,
};

export const SPRING_BOUNCY: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 22,
  mass: 0.9,
};

export const SPRING_SHEET: Transition = {
  type: 'spring',
  stiffness: 360,
  damping: 34,
  mass: 0.9,
};

// Backwards-compatible aliases matching existing lib/utils exports
export const springTransition: Transition = SPRING_SNAPPY;
export const sheetSpring: Transition = SPRING_SHEET;

export const stagger = (index: number, step = 0.04, maxDelay = 0.32): { style: React.CSSProperties } => ({
  style: {
    animationDelay: `${Math.min(index * step, maxDelay)}s`,
  },
});

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.34,
      delay: Math.min(custom * 0.04, 0.28),
      ease: EASE_OUT_EXPO,
    },
  }),
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.18, ease: EASE_SMOOTH },
  },
};

export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: SPRING_SNAPPY,
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.15, ease: EASE_SMOOTH },
  },
};

export const listItemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.26,
      delay: index < 8 ? index * 0.03 : 0,
      ease: EASE_OUT_EXPO,
    },
  }),
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.18, ease: EASE_SMOOTH },
  },
};

export const sheetVariants: Variants = {
  hidden: { y: '100%' },
  visible: { y: 0, transition: SPRING_SHEET },
  exit: { y: '100%', transition: { duration: 0.22, ease: EASE_SMOOTH } },
};

export const drawerVariants: Variants = {
  hidden: { x: '104%' },
  visible: { x: 0, transition: SPRING_SHEET },
  exit: { x: '104%', transition: { duration: 0.22, ease: EASE_SMOOTH } },
};

export const modalVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 14 },
  visible: { opacity: 1, scale: 1, y: 0, transition: SPRING_SNAPPY },
  exit: { opacity: 0, scale: 0.96, y: 10, transition: { duration: 0.16, ease: EASE_SMOOTH } },
};

export const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

/**
 * Progressive enhancement wrapper for the View Transitions API.
 * Runs the state update inside document.startViewTransition when available and motion is allowed.
 */
export function runWithViewTransition(update: () => void, reducedMotion = false): void {
  if (
    reducedMotion ||
    typeof document === 'undefined' ||
    typeof (document as Document & { startViewTransition?: (cb: () => void) => unknown }).startViewTransition !== 'function'
  ) {
    update();
    return;
  }
  try {
    (document as Document & { startViewTransition: (cb: () => void) => unknown }).startViewTransition(update);
  } catch {
    update();
  }
}