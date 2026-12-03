"use client";

import { useSyncExternalStore } from "react";
import { matches, subscribeTo } from "@/utils/mediaQuery";

const FINE_POINTER = "(pointer: fine)";
const subscribe = subscribeTo(FINE_POINTER);

/** True on devices with a precise pointer (mouse / trackpad). */
const useHasFinePointer = () =>
  useSyncExternalStore(
    subscribe,
    () => matches(FINE_POINTER),
    () => false
  );

export default useHasFinePointer;
