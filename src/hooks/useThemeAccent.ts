"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { ACCENT_STORAGE_KEY, ACCENTS } from "@/constants/theme";

/**
 * The saved pick, read through `useSyncExternalStore` rather than an effect:
 * the server snapshot is the primary, so the first client render matches the
 * HTML and React swaps in the stored value straight after hydration.
 */
let listeners: Array<() => void> = [];

/** Store subscription for the saved accent: notified on a local pick and on `storage` events from other tabs. */
const subscribe = (onChange: () => void) => {
  listeners.push(onChange);
  // Keeps other tabs in step.
  window.addEventListener("storage", onChange);
  return () => {
    listeners = listeners.filter((l) => l !== onChange);
    window.removeEventListener("storage", onChange);
  };
};

/** Reads the saved accent, falling back to the first one when it is missing, unknown or storage is unavailable. */
const readStored = (): string => {
  try {
    const saved = localStorage.getItem(ACCENT_STORAGE_KEY);
    return saved && ACCENTS.some((a) => a.value === saved) ? saved : ACCENTS[0].value;
  } catch {
    return ACCENTS[0].value;
  }
};

const serverSnapshot = () => ACCENTS[0].value;

/** The saved accent and a setter for it; pushes the current value at the document as `--v2-accent-pick`. */
const useThemeAccent = () => {
  const accent = useSyncExternalStore(subscribe, readStored, serverSnapshot);

  const apply = useCallback((value: string) => {
    try {
      localStorage.setItem(ACCENT_STORAGE_KEY, value);
    } catch {
      // Private mode — the pick just won't survive a reload.
    }
    listeners.forEach((l) => l());
  }, []);

  // Push the chosen accent at the document. Syncing an external system is
  // what an effect is for, and it runs for the restored value too.
  useEffect(() => {
    document.documentElement.style.setProperty("--v2-accent-pick", accent);
  }, [accent]);

  return { accent, apply };
};

export default useThemeAccent;
