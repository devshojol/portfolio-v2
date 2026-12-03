"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/Common/Magnetic";
import { socials } from "@/data/portfolio";
import HeroSocialIcon from "./HeroSocialIcon";

/** Hero call-to-action row: the two main buttons and the social icon links. */
const HeroActions = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
      className="mt-9 flex flex-wrap items-center gap-3">
      <Magnetic strength={0.25}>
        <a
          href="#projects"
          className="group from-accent to-sky relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-linear-to-r px-6 py-3 text-sm font-semibold text-[#03151c] shadow-[0_0_30px_-8px_#22d3ee]">
          <span className="relative z-10">See my work</span>
          <svg
            className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden>
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
          <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-500 group-hover:translate-x-0" />
        </a>
      </Magnetic>

      <Magnetic strength={0.25}>
        <a
          href="#contact"
          className="border-line-strong bg-surface/60 text-ink hover:border-accent/50 hover:text-accent-soft inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium backdrop-blur-md transition-colors duration-300">
          Get in touch
        </a>
      </Magnetic>

      <div className="ml-1 flex items-center gap-1.5">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            aria-label={s.label}
            className="border-line text-ink-dim hover:border-accent/50 hover:text-accent grid h-10 w-10 place-items-center rounded-full border transition-all duration-300 hover:-translate-y-0.5">
            <HeroSocialIcon name={s.label} />
          </a>
        ))}
      </div>
    </motion.div>
  );
};

export default HeroActions;
