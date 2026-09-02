"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";

const sectionVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.4, 0.25, 1],
      staggerChildren: 0.12,
    },
  },
};

const childVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  /** Fraction of element visible before triggering (0–1). Default: 0.15 */
  threshold?: number;
}

/**
 * Wraps section content with a viewport-triggered stagger reveal.
 * Children wrapped in `<SectionReveal.Item>` animate in sequence.
 */
export function SectionReveal({ children, className, threshold = 0.15 }: SectionRevealProps) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: threshold }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Animatable child item — inherits stagger timing from parent SectionReveal. */
SectionReveal.Item = function SectionRevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={childVariants} className={className}>
      {children}
    </motion.div>
  );
};
