"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode, useRef } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import useViewportPlace from "@/hooks/useViewportPlace";

const EASE = [0.16, 1, 0.3, 1] as const;

const variants: Variants = {
  below: { opacity: 0, y: 56, scale: 0.985 },
  in: { opacity: 1, y: 0, scale: 1 },
  above: { opacity: 0, y: -40, scale: 0.985 },
};

/** Lifts a case-study section in as it scrolls up into view and lets it drift out as it leaves, in both directions. */
const ProjectDetailReveal = ({ children, className }: { children: ReactNode; className?: string }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const place = useViewportPlace(sectionRef);
  const isReduced = usePrefersReducedMotion();

  return (
    <motion.div
      ref={sectionRef}
      className={className}
      variants={variants}
      initial={false}
      animate={isReduced ? "in" : place}
      transition={{ duration: 0.75, ease: EASE }}>
      {children}
    </motion.div>
  );
};

export default ProjectDetailReveal;
