"use client";

import { AnimatePresence, motion } from "framer-motion";
import { type CSSProperties } from "react";
import { heroMoodLines } from "@/data/heroMoodLines";
import useMoodLine from "@/hooks/useMoodLine";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/utils/cn";

/** Speech bubble over the hero figure, cycling through the current mood's lines. Key it by mood so each starts clean. */
const HeroMoodBubble = ({ mood, playing }: { mood: keyof typeof heroMoodLines; playing: boolean }) => {
  const { at, isThought, lines } = heroMoodLines[mood];
  const line = useMoodLine(lines.length, playing);
  const isReduced = usePrefersReducedMotion();

  return (
    <AnimatePresence>
      {line !== null && (
        <motion.span
          key={line}
          className={cn("hero-mood-bubble", isThought && "hero-mood-bubble--thought")}
          style={{ "--at-x": at.x, "--at-y": at.y } as CSSProperties}
          initial={isReduced ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 6 }}
          animate={isReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          exit={isReduced ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 4 }}
          transition={isReduced ? { duration: 0.15 } : { type: "spring", stiffness: 420, damping: 24 }}>
          {lines[line]}
        </motion.span>
      )}
    </AnimatePresence>
  );
};

export default HeroMoodBubble;
