"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { getLenis } from "@/components/SmoothScroll";
import { findProjectDetail } from "@/data/projectDetails";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import ProjectDetail from "./ProjectDetail";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Desktop case-study overlay: the page blurs behind a panel that scrolls on its own; Escape or the backdrop closes it. */
const ProjectModal = ({
  slug,
  onClose,
  onSelect,
}: {
  /** The open project, or null when the modal is closed. */
  slug: string | null;
  onClose: () => void;
  onSelect: (slug: string) => void;
}) => {
  const project = slug ? findProjectDetail(slug) : undefined;
  const isReduced = usePrefersReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);

  // Hold the page still while the panel is up, and hand it back afterwards.
  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      getLenis()?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  // Previous / next swaps the project in place; start each one from the top.
  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [slug]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          ref={scrollerRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} case study`}
          data-lenis-prevent
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="v2-detail-scroll fixed inset-0 z-60 overflow-y-auto overscroll-contain bg-black/55 p-6 backdrop-blur-xl xl:p-10">
          <motion.div
            initial={isReduced ? false : { y: 56, scale: 0.985 }}
            animate={{ y: 0, scale: 1 }}
            exit={isReduced ? undefined : { y: 32 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="v2 relative mx-auto max-w-[86rem] rounded-[1.75rem] border border-white/10 shadow-2xl shadow-black/60">
            {/* Zero-height sticky row, so the button rides along without pushing the title down. */}
            <div className="sticky top-5 z-10 flex h-0 justify-end pr-5">
              <button
                type="button"
                onClick={onClose}
                className="v2-label h-fit rounded-full border border-white/15 bg-black/60 px-5 py-2.5 text-white backdrop-blur-md transition-colors hover:border-(--v2-accent) hover:text-(--v2-accent)">
                Close
              </button>
            </div>
            <div className="px-10 pt-14 pb-12 xl:px-16 xl:pt-16">
              <ProjectDetail key={project.slug} project={project} onSelect={onSelect} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ProjectModal;
