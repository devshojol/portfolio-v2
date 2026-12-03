"use client";

import { useSyncExternalStore } from "react";
import { LARGE } from "@/constants/skills";

/** True once there's room for the branching diagram. */
const useSkillsLarge = () => {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(LARGE);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(LARGE).matches,
    () => false
  );
};

export default useSkillsLarge;
