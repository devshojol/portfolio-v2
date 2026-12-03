"use client";

import { useRef, useState } from "react";
import { projects } from "@/data/portfolio";
import { gsap, useGSAP } from "@/utils/gsap";
import SectionShell from "../SectionShell";
import AvProjectCard from "./AvProjectCard";

/**
 * Both deployments share one sticky frame: the first card holds the screen for
 * the first half of the section's scroll, then hands over to the second.
 */
const Deck = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useGSAP(
    () => {
      const section = document.getElementById("deployments");
      if (!section) return;

      gsap.set('[data-card="0"]', { opacity: 0, y: 46 });
      gsap.set('[data-card="1"]', { opacity: 0, y: 62, filter: "blur(6px)" });

      /* Card one arrives on the same approach as the section heading — the
         trigger element is passed directly because `useGSAP` would scope a
         selector string to this component, which sits inside that section. */
      gsap.fromTo(
        '[data-card="0"]',
        { opacity: 0, y: 46 },
        {
          opacity: 1,
          y: 0,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 60%", end: "top top", scrub: 0.6 },
        }
      );

      /* The handover happens halfway through the stretch where the panel is
         parked, so each card gets a screenful of scroll to itself. */
      const swap = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (self) => setIndex(self.progress < 0.5 ? 0 : 1),
        },
      });

      swap
        .to('[data-card="0"]', { opacity: 0, y: -54, filter: "blur(6px)", duration: 0.12 }, 0.4)
        .fromTo(
          '[data-card="1"]',
          { opacity: 0, y: 62, filter: "blur(6px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.14, ease: "power3.out" },
          0.5
        )
        .set({}, {}, 1);
    },
    { scope: ref }
  );

  return (
    <div ref={ref}>
      <div className="av-deck grid">
        {projects.map((p, i) => (
          <AvProjectCard key={p.id} p={p} i={i} isActive={i === index} />
        ))}
      </div>

      {/* deck position */}
      <div className="av-deck-progress mt-8 flex items-center gap-4">
        <span className="av-mono text-[10px] tracking-[0.24em] text-(--paper-dim)">
          0{index + 1} / 0{projects.length}
        </span>
        <span className="relative h-px max-w-40 flex-1 bg-white/15">
          <span
            className="absolute inset-y-0 left-0 bg-(--gamma) transition-[width] duration-500"
            style={{ width: `${((index + 1) / projects.length) * 100}%` }}
          />
        </span>
        <a
          href="https://github.com/devshojol"
          target="_blank"
          rel="noreferrer"
          className="av-mono text-[10px] tracking-[0.2em] text-(--paper-dim) uppercase transition-colors hover:text-(--gamma)">
          More on GitHub ↗
        </a>
      </div>
    </div>
  );
};

/** File 03, “Deployments”: wraps the project card deck in its section shell. */
const AvProjects = () => {
  return (
    <SectionShell
      id="deployments"
      file="03"
      label="Deployments"
      title="Two apps, live"
      kicker="Both out on the Play Store and the App Store."
      height="h-[300vh]">
      <Deck />
    </SectionShell>
  );
};

export default AvProjects;
