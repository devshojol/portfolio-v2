"use client";

import { animate, useMotionValue } from "framer-motion";
import { type RefObject, useEffect } from "react";
import type { Arrival } from "@/hooks/useArrived";
import { clamp01, onFrame } from "@/utils/scrollDriver";

/** Scroll progress of the skills section: scrubbed against the pinned track, or played once on arrival when not pinned. */
const useSkillsProgress = (pinned: boolean, arrival: Arrival, trackRef: RefObject<HTMLDivElement | null>) => {
  /** 0 → 1 across the section. Drives everything; never re-renders React. */
  const progress = useMotionValue(0);

  useEffect(() => {
    if (!pinned) {
      // Nothing to scrub against — play the same sequence once on arrival.
      const controls = animate(progress, arrival === "hidden" ? 0 : 1, {
        duration: 1.8,
        ease: "easeOut",
      });
      return () => controls.stop();
    }
    return onFrame(() => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      progress.set(travel > 0 ? clamp01(-rect.top / travel) : 1);
    });
  }, [pinned, arrival, progress, trackRef]);

  return progress;
};

export default useSkillsProgress;
