"use client";

import { type RefObject, useEffect, useState } from "react";

export type ViewportPlace = "below" | "in" | "above";

/** Where an element sits against the middle band of the screen: still below it, inside it, or already scrolled past. */
const useViewportPlace = (targetRef: RefObject<HTMLElement | null>) => {
  const [place, setPlace] = useState<ViewportPlace>("below");

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) return setPlace("in");
        setPlace(entry.boundingClientRect.top > (entry.rootBounds?.top ?? 0) ? "below" : "above");
      },
      { rootMargin: "-8% 0px -8% 0px" }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetRef]);

  return place;
};

export default useViewportPlace;
