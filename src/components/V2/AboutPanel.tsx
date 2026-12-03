"use client";

import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** One bordered cell of the 2×2, with its own corner label. */
const AboutPanel = ({ label, delay, children }: { label: string; delay: number; children: ReactNode }) => {
  return (
    <Reveal y={24} offset={80} delay={delay} className="border border-white/10">
      <div className="flex h-full flex-col p-6 md:p-8">
        <p className="v2-label mb-6 text-white/35">({label})</p>
        {children}
      </div>
    </Reveal>
  );
};

export default AboutPanel;
