"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { MIN_SCALE, SHELL } from "@/constants/skills";

/**
 * Fit the pinned diagram to the viewport.
 *
 * At narrower desktops the three columns are tight enough that the side
 * panels wrap to six rows, and the whole map grows taller than the screen —
 * which clipped the bottom box off at 1024. Rather than let it overflow, it
 * scales down just enough to fit and rides up toward the top; when there is
 * room again the scale returns to 1 and it sits where it was.
 *
 * `offsetHeight` is a layout value and ignores the transform, so measuring
 * the thing we are scaling can't feed back on itself.
 */
const useSkillsFit = (pinned: boolean) => {
  const fitRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ scale: 1, height: 0 });

  const applyFit = useCallback(() => {
    const el = fitRef.current;
    const natural = el?.offsetHeight ?? 0;
    if (!natural) return;
    const room = window.innerHeight - SHELL;
    const scale = Math.min(1, Math.max(MIN_SCALE, room / natural));
    setFit({ scale, height: natural * scale });
  }, []);

  useLayoutEffect(() => {
    if (!pinned) return;
    applyFit();
    const el = fitRef.current;
    if (!el) return;
    const ro = new ResizeObserver(applyFit);
    ro.observe(el);
    window.addEventListener("resize", applyFit, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", applyFit);
    };
  }, [pinned, applyFit]);

  return { fitRef, fit };
};

export default useSkillsFit;
