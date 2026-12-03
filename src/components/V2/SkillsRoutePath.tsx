"use client";

import { motion, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { DRAW_END } from "@/constants/skills";

/** One connector line of the skills diagram, drawn in with scroll progress and tinted with the accent while active. */
const SkillsRoutePath = ({
  d,
  progress,
  active,
  order,
}: {
  d: string;
  progress: MotionValue<number>;
  active: boolean;
  order: number;
}) => {
  // Routes start together but finish apart, so the map unfolds rather than
  // snapping into place all at once.
  const from = order * 0.03;
  const pathLength = useTransform(progress, [from, DRAW_END + from], [0, 1]);

  return (
    <motion.path
      d={d}
      style={{ pathLength }}
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      animate={{ stroke: active ? "var(--v2-accent)" : "rgba(255,255,255,0.18)" }}
      transition={{ duration: 0.25 }}
    />
  );
};

export default SkillsRoutePath;
