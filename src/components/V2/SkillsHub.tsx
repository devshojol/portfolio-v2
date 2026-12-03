"use client";

import { AnimatePresence, motion, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { skillClusters } from "@/data/v2";

/* ── Hub ───────────────────────────────────────────────── */

/** The hub box of the skills diagram, with a readout naming whichever chip is hovered. */
const SkillsHub = ({ progress, hover }: { progress: MotionValue<number>; hover: [number, string] | null }) => {
  const opacity = useTransform(progress, [0, 0.06], [0, 1]);
  const y = useTransform(progress, [0, 0.06], [16, 0]);
  const label = hover ? skillClusters[hover[0]].label : "Hover to inspect";

  return (
    <motion.div style={{ opacity, y }} className="relative mx-auto w-fit">
      {/* Slow breathing glow, so the hub never sits completely still. */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-16 -z-10 rounded-full bg-(--v2-accent) blur-3xl"
        animate={{ opacity: [0.07, 0.16, 0.07], scale: [1, 1.1, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <div data-hub className="border border-(--v2-accent)/40 bg-black/40 px-10 py-5 text-center backdrop-blur-sm">
        <h2 className="v2-display text-xl md:text-3xl">My Skills</h2>
        {/* Fixed-height slot so a swapping readout can't shift the diagram. */}
        <div className="mt-2 flex h-4 items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={hover ? hover[1] : "idle"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="v2-label whitespace-nowrap">
              {hover ? (
                <>
                  <span className="text-(--v2-accent)">{hover[1]}</span>
                  <span className="text-white/35"> — {label}</span>
                </>
              ) : (
                <span className="text-white/25">{label}</span>
              )}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default SkillsHub;
