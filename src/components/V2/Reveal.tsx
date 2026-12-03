"use client";

import { motion } from "framer-motion";
import { type CSSProperties, type ReactNode, useRef } from "react";
import useArrived from "@/hooks/useArrived";

/**
 * Fades and lifts its children in when they reach the viewport.
 */
const Reveal = ({
  children,
  className,
  style,
  y = 32,
  delay = 0,
  /** How far into the viewport the element must reach to count as arrived. */
  offset = 60,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  y?: number;
  delay?: number;
  offset?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const state = useArrived(ref, offset);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={false}
      animate={state === "hidden" ? { opacity: 0, y } : { opacity: 1, y: 0 }}
      transition={state === "shown" ? { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] } : { duration: 0 }}>
      {children}
    </motion.div>
  );
};

export default Reveal;
