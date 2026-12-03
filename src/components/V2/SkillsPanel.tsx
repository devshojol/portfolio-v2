"use client";

import { motion } from "framer-motion";
import type { MotionValue } from "framer-motion";
import type { SkillCluster } from "@/data/v2";
import SkillsChip from "./SkillsChip";

/* ── Clusters ──────────────────────────────────────────── */

/** One bordered cluster of the skills diagram: its label and its chips, outlined in the accent while one is hovered. */
const SkillsPanel = ({
  cluster,
  clusterIndex,
  baseIndex,
  total,
  progress,
  hover,
  setHover,
  className,
}: {
  cluster: SkillCluster;
  clusterIndex: number;
  baseIndex: number;
  total: number;
  progress: MotionValue<number>;
  hover: [number, string] | null;
  setHover: (v: [number, string] | null) => void;
  className: string;
}) => {
  const active = hover?.[0] === clusterIndex;

  return (
    <motion.div
      data-panel
      animate={{ borderColor: active ? "var(--v2-accent)" : "rgba(255,255,255,0.12)" }}
      transition={{ duration: 0.25 }}
      className={`border p-5 lg:p-6 ${className}`}>
      <p className="v2-label mb-4 text-white/35">({cluster.label})</p>
      <ul className="flex flex-wrap gap-2">
        {cluster.items.map((skill, i) => (
          <SkillsChip
            key={skill}
            skill={skill}
            clusterIndex={clusterIndex}
            step={(baseIndex + i) / Math.max(1, total - 1)}
            progress={progress}
            dimmed={hover !== null && hover[1] !== skill}
            lifted={hover?.[1] === skill}
            setHover={setHover}
          />
        ))}
      </ul>
    </motion.div>
  );
};

export default SkillsPanel;
