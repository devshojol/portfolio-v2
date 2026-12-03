"use client";

import { motion } from "framer-motion";
import { stats } from "@/data/portfolio";

/** Strip of headline stats under the hero buttons. */
const HeroStats = () => {
  return (
    <motion.dl
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 1.15 }}
      className="border-line bg-line/60 mt-14 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-xl border sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-night/70 px-4 py-4 backdrop-blur-sm">
          <dt className="text-ink font-mono text-2xl font-semibold">
            {s.value}
            <span className="text-accent">{s.suffix}</span>
          </dt>
          <dd className="text-ink-faint mt-1 text-[11px] tracking-[0.12em] uppercase">{s.label}</dd>
        </div>
      ))}
    </motion.dl>
  );
};

export default HeroStats;
