"use client";

import { useSyncExternalStore } from "react";
import { matches, subscribeTo } from "@/utils/mediaQuery";

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribe = subscribeTo(REDUCED);

/** True when the visitor has asked for reduced motion. */
const usePrefersReducedMotion = () =>
  useSyncExternalStore(
    subscribe,
    () => matches(REDUCED),
    () => false
  );

export default usePrefersReducedMotion;
