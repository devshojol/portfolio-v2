"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useContext, useEffect, useRef, useState } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import { galleryCards } from "./projectGalleryCards";
import ProjectGalleryHeading from "./ProjectGalleryHeading";
import ProjectScrollRoot from "./ProjectScrollRoot";
import { type Project } from "./projectTypes";

/**
 * Vertical scroll drives the strip sideways. The section is three container
 * heights tall and the sticky viewport is a third of that, so one screen of
 * gallery costs three screens of scrolling.
 *
 * Those are percentages rather than `vh` because inside the folder window a
 * viewport unit means the whole browser, not the window. Percentages only
 * resolve against a definite height, which is why `ProjectChapter` returns a
 * fragment — this section has to be a direct child of the scroll container.
 */
const ProjectHorizontalGallery = ({ project }: { project: Project }) => {
  const root = useContext(ProjectScrollRoot);
  const reduced = usePrefersReducedMotion();

  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    // Measured rather than guessed at with a percentage: the card widths are
    // responsive, so the exact travel is only knowable at runtime. The
    // observer fires once on observe, which doubles as the initial measure.
    const observer = new ResizeObserver(() => {
      setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));
    });
    observer.observe(track);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    container: root ?? undefined,
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  const cards = galleryCards(project);

  // Reduced motion gets an ordinary swipeable strip — no scroll hijacking,
  // no three-screen-tall section to get past.
  if (reduced) {
    return (
      <section className="py-10">
        <ProjectGalleryHeading project={project} />
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 md:px-12">
          {cards.map((card) => (
            <div key={card.key} className="snap-center">
              {card.node}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="relative h-[300%]">
      <div ref={viewportRef} className="sticky top-0 flex h-[33.3333%] flex-col justify-center">
        <ProjectGalleryHeading project={project} />

        <div className="overflow-hidden">
          <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-4 px-5 sm:gap-6 sm:px-8 md:px-12">
            {cards.map((card) => (
              <div key={card.key}>{card.node}</div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProjectHorizontalGallery;
