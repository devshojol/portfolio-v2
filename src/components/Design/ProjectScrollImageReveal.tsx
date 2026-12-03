"use client";

import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { type ReactNode, useContext, useRef } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/utils/cn";
import ProjectScrollRoot from "./ProjectScrollRoot";

/**
 * Scroll image reveal: a mask wipes up off the content while the content
 * itself settles back from a slight overscale, so the frame and the thing
 * inside it move at different rates. Driven by scroll position rather than a
 * one-shot trigger, so scrubbing back up plays it in reverse.
 */
const ProjectScrollImageReveal = ({
  children,
  className,
  variant = "media",
}: {
  children: ReactNode;
  className?: string;
  /**
   * Media settles back from an overscale, the way the Motion example does it.
   * Text lifts instead — zooming a paragraph reads as a rendering glitch, and
   * a scaled block of prose also pushes past its own box sideways.
   */
  variant?: "media" | "text";
}) => {
  const root = useContext(ProjectScrollRoot);
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    container: root ?? undefined,
    target: ref,
    offset: ["start 0.95", "end 0.55"],
  });

  const wipe = useTransform(scrollYProgress, [0, 1], [100, 0]);
  // Built as a template rather than interpolating two inset() strings, so the
  // value is always a well-formed clip-path.
  const clipPath = useMotionTemplate`inset(${wipe}% 0% 0% 0%)`;
  const scale = useTransform(scrollYProgress, [0, 1], [1.16, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["12%", "0%"]);

  const reduced = usePrefersReducedMotion();
  if (reduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={ref} className={cn("overflow-hidden", className)} style={{ clipPath }}>
      <motion.div style={variant === "media" ? { scale } : { y }}>{children}</motion.div>
    </motion.div>
  );
};

export default ProjectScrollImageReveal;
