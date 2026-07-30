import type { Variants, Transition } from 'motion/react'

export const spring: Transition = {
  type: 'spring',
  stiffness: 120,
  damping: 14,
  mass: 0.8,
}

export const springHeavy: Transition = {
  type: 'spring',
  stiffness: 80,
  damping: 12,
  mass: 1.2,
}

export const springGentle: Transition = {
  type: 'spring',
  stiffness: 100,
  damping: 18,
  mass: 0.6,
}

export const fadeIn: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0 },
}

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0 },
}

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
}

export const stagger = {
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

export const statSpring = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
}
