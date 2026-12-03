"use client";

import { useSyncExternalStore } from "react";
import { matches, subscribeTo } from "@/utils/mediaQuery";

/** Tailwind's `lg`: below it the layout is the phone / tablet one. */
const WIDE = "(min-width: 1024px)";
const subscribe = subscribeTo(WIDE);

/**
 * True from the `lg` breakpoint up. Returns false during SSR and on the first
 * client render, so phones and tablets never mount the wide layout first.
 */
const useIsWideScreen = () =>
  useSyncExternalStore(
    subscribe,
    () => matches(WIDE),
    () => false
  );

export default useIsWideScreen;
