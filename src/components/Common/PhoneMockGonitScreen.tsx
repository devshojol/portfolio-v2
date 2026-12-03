"use client";

import { motion } from "framer-motion";

/** Mock screen for the Gonit app: a quiz question with four options and the correct one pulsing. */
const PhoneMockGonitScreen = () => {
  return (
    <div className="flex h-full flex-col px-3.5 pt-9 pb-3.5">
      <div className="flex items-center justify-between">
        <span className="text-accent text-[9px] font-semibold tracking-wide">গণিত</span>
        <span className="bg-accent/15 text-accent-soft rounded-full px-2 py-0.5 text-[7px]">Class 6</span>
      </div>

      <div className="border-line bg-surface/80 mt-3 rounded-lg border p-2.5">
        <div className="text-ink-faint text-[7px] tracking-wider uppercase">Question 4 / 10</div>
        <div className="text-ink mt-1.5 font-mono text-[11px] leading-snug">If 3x + 7 = 25, what is x?</div>
      </div>

      <div className="mt-2.5 space-y-1.5">
        {[
          { t: "4", s: "idle" },
          { t: "6", s: "correct" },
          { t: "9", s: "idle" },
          { t: "12", s: "idle" },
        ].map((o, i) => (
          <motion.div
            key={o.t}
            animate={o.s === "correct" ? { scale: [1, 1.03, 1] } : {}}
            transition={{ duration: 1.6, repeat: Infinity, delay: 0.4 }}
            className={`flex items-center justify-between rounded-md border px-2 py-1.5 text-[9px] ${
              o.s === "correct"
                ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-300"
                : "border-line bg-surface/50 text-ink-dim"
            }`}>
            <span className="font-mono">
              {String.fromCharCode(65 + i)}. {o.t}
            </span>
            {o.s === "correct" && (
              <svg
                width="9"
                height="9"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-auto">
        <div className="text-ink-faint mb-1 flex justify-between text-[7px]">
          <span>Progress</span>
          <span className="text-accent font-mono">40%</span>
        </div>
        <div className="bg-line h-1 overflow-hidden rounded-full">
          <motion.div
            initial={{ width: "12%" }}
            whileInView={{ width: "40%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
            className="from-accent to-sky h-full rounded-full bg-linear-to-r"
          />
        </div>
      </div>
    </div>
  );
};

export default PhoneMockGonitScreen;
