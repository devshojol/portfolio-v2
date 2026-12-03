"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

/**
 * The live instance, for the rare caller that has to drive the scroll itself
 * rather than react to it — the /avengers cinema mode plays the page at the
 * footage's own pace and needs Lenis to yield the wheel and take its position.
 * Null when reduced motion is on, since there is no Lenis to hand out.
 */
let current: Lenis | null = null;
/** Returns the active Lenis instance, or null when smooth scrolling is off. */
export const getLenis = () => current;

/** Runs Lenis smooth scrolling for the whole app; does nothing when the visitor prefers reduced motion. */
const SmoothScroll = ({ children }: { children: React.ReactNode }) => {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    current = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // Anchor links routed through Lenis for a smooth glide
    const onClick = (e: MouseEvent) => {
      // A component may have handled this anchor itself — sticky sections
      // can't be located by their rect, so /v2 resolves those targets on its
      // own. Re-handling here would animate to a second, wrong position.
      if (e.defaultPrevented) return;
      const anchor = (e.target as HTMLElement)?.closest?.('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.25 });
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
      lenis.destroy();
      current = null;
    };
  }, [reduced]);

  return <>{children}</>;
};

export default SmoothScroll;
