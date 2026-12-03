"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/portfolio";
import ProjectChapter from "./ProjectChapter";
import ProjectReveal from "./ProjectReveal";
import ProjectScrollRoot from "./ProjectScrollRoot";

/**
 * Fills its parent and scrolls internally — sized for the folder window,
 * where the parent has a definite height.
 *
 * The content is held back until the scroll container is on screen. React
 * attaches refs child-first, so a plain `useRef` here would still be null when
 * the children's effects run, and every `useScroll` / `whileInView` inside
 * would bind to the browser viewport instead of this element — which is what
 * left the whole panel frozen at opacity 0.
 */
const Projects = () => {
  const [rootEl, setRootEl] = useState<HTMLDivElement | null>(null);
  const rootRef = useMemo(() => ({ current: rootEl }), [rootEl]);

  return (
    <div
      ref={setRootEl}
      // Keeps the wheel from being swallowed by the page's Lenis instance.
      data-lenis-prevent
      className="relative h-full overflow-x-hidden overflow-y-auto overscroll-contain">
      {rootEl && (
        <ProjectScrollRoot.Provider value={rootRef}>
          {projects.map((project, i) => (
            <ProjectChapter key={project.id} project={project} index={i} />
          ))}

          <ProjectReveal className="px-5 py-16 sm:px-8 md:px-12">
            <p className="text-ink-faint text-sm">{projects.length} products — both shipped and live on the stores.</p>
          </ProjectReveal>
        </ProjectScrollRoot.Provider>
      )}
    </div>
  );
};

export default Projects;
