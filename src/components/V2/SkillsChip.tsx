"use client";

import { motion, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { CHIP_SPAN, CHIPS_FROM, CHIPS_TO } from "@/constants/skills";

/** One skill chip: enters with scroll progress in its own slice, then dims or lifts according to what is hovered. */
const SkillsChip = ({
  skill,
  clusterIndex,
  step,
  progress,
  dimmed,
  lifted,
  setHover,
}: {
  skill: string;
  clusterIndex: number;
  step: number;
  progress: MotionValue<number>;
  dimmed: boolean;
  lifted: boolean;
  setHover: (v: [number, string] | null) => void;
}) => {
  // Each chip owns a slice of the chip window, offset by its place in the run.
  const start = CHIPS_FROM + step * (CHIPS_TO - CHIPS_FROM - CHIP_SPAN);
  const opacity = useTransform(progress, [start, start + CHIP_SPAN], [0, 1]);
  const y = useTransform(progress, [start, start + CHIP_SPAN], [14, 0]);
  const scale = useTransform(progress, [start, start + CHIP_SPAN], [0.92, 1]);

  return (
    // Reveal rides the outer element and the spotlight the inner one, so the
    // two opacities multiply instead of fighting over the same property.
    <motion.li style={{ opacity, y, scale }}>
      <motion.button
        type="button"
        onHoverStart={() => setHover([clusterIndex, skill])}
        onHoverEnd={() => setHover(null)}
        onFocus={() => setHover([clusterIndex, skill])}
        onBlur={() => setHover(null)}
        animate={{ opacity: dimmed ? 0.28 : 1, y: lifted ? -3 : 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="v2-label group relative block cursor-default overflow-hidden border border-white/15 px-3 py-2 text-white/70 transition-colors duration-300 hover:border-(--v2-accent) hover:text-black focus-visible:border-(--v2-accent) focus-visible:text-black focus-visible:outline-hidden">
        {/* Accent sweeps up behind the label, as on the buttons. */}
        <span className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-(--v2-accent) transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
        <span className="relative z-10">{skill}</span>
      </motion.button>
    </motion.li>
  );
};

export default SkillsChip;
