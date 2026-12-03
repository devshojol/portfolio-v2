"use client";

import { type RefObject, useEffect, useLayoutEffect, useState } from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Pending = { el: HTMLElement; offset: number; show: () => void };

export type Arrival = "idle" | "hidden" | "shown";

/**
 * One rAF loop for every element still waiting to be revealed, running only
 * while something is pending.
 *
 * Two cheaper approaches don't hold up here. `whileInView`'s
 * IntersectionObserver misses elements that cross the whole viewport inside a
 * single frame — it reports "not intersecting" on both sides of the jump, and
 * the element stays at opacity 0 for the rest of the session. Listening for
 * `scroll` misses them too, because Lenis drives the page from its own rAF
 * loop and emits only a handful of native scroll events per gesture, so a
 * reveal can sit un-fired until the visitor happens to scroll again.
 *
 * Polling a few rects per frame costs nothing next to the scrolling itself,
 * and the loop shuts down for good once the last element has arrived.
 */
const pending = new Set<Pending>();
let frame = 0;

const tick = () => {
  frame = 0;
  for (const p of pending) {
    if (p.el.getBoundingClientRect().top < window.innerHeight - p.offset) {
      pending.delete(p);
      p.show();
    }
  }
  if (pending.size) frame = requestAnimationFrame(tick);
};

/** Adds an element to the shared arrival loop, starting the loop if it is idle; returns the unsubscribe. */
const watch = (p: Pending) => {
  pending.add(p);
  if (!frame) frame = requestAnimationFrame(tick);
  return () => {
    pending.delete(p);
  };
};

/**
 * Reports when an element has reached the viewport, using the loop above.
 *
 * Split out of `Reveal` so a component can drive its own animation from the
 * same robust trigger — the skills grid staggers dozens of chips off one
 * observation rather than giving each its own.
 *
 * Starts `idle`, meaning "render normally": the server HTML is readable with
 * JavaScript off, and the hidden state is set in a layout effect before paint,
 * so nothing flashes.
 */
const useArrived = (ref: RefObject<HTMLElement | null>, offset = 60): Arrival => {
  const [state, setState] = useState<Arrival>("idle");

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (el.getBoundingClientRect().top < window.innerHeight - offset) {
      setState("shown");
      return;
    }
    setState("hidden");
    return watch({ el, offset, show: () => setState("shown") });
  }, [ref, offset]);

  return state;
};

export default useArrived;
