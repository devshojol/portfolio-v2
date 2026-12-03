"use client";

import { type RefObject, useState } from "react";
import { SECTIONS } from "@/constants/avengers";
import { gsap, ScrollTrigger, useGSAP } from "@/utils/gsap";

/** Tracks the active section and overall page progress for the Avengers HUD, scaling its progress bar as it goes. */
const useAvengersHudScroll = (rootRef: RefObject<HTMLDivElement | null>, barRef: RefObject<HTMLDivElement | null>) => {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useGSAP(
    () => {
      /* Resolved against the document, not the hook's scope: `useGSAP` scopes
         selector strings to the HUD element, which contains none of the
         sections — a string here would silently fall back to the whole page. */
      const triggers = SECTIONS.map((section, i) =>
        ScrollTrigger.create({
          trigger: document.getElementById(section.id) ?? undefined,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
          /* Triggers are first measured behind the loading screen, where the
             document has no scroll distance at all; re-assert the reading once
             the real measurements land. */
          onRefresh: (self) => {
            if (self.isActive) setActive(i);
          },
        })
      );

      const page = ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          setProgress(self.progress);
          gsap.set(barRef.current, { scaleX: self.progress });
        },
      });

      return () => {
        triggers.forEach((t) => t.kill());
        page.kill();
      };
    },
    { scope: rootRef }
  );

  return { active, progress };
};

export default useAvengersHudScroll;
