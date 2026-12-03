"use client";

import { motion } from "motion/react";
import { type ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Plain enter-on-scroll: fade and lift. Used for text blocks.
 *
 * No `viewport.root`, on purpose: an IntersectionObserver already clips the
 * target against every scrolling ancestor on the way up, so something
 * scrolled out of the folder window reads as off screen against the default
 * viewport anyway. Skipping it also means this doesn't depend on the
 * container ref being populated before the observer is built.
 */
const ProjectReveal = ({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
};

export default ProjectReveal;
