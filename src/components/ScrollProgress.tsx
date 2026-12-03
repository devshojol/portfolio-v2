"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gradient bar fixed to the top of the page that fills as the page scrolls. */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, { stiffness: 220, damping: 34, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX: width }}
      className="from-accent via-sky to-indigo fixed top-0 left-0 z-65 h-px w-full origin-left bg-linear-to-r"
    />
  );
};

export default ScrollProgress;
