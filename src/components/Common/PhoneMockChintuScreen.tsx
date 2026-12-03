"use client";

import { motion } from "framer-motion";

/** Mock screen for the Chintu app: a story card above a grid of activity tiles. */
const PhoneMockChintuScreen = () => {
  return (
    <div className="flex h-full flex-col px-3.5 pt-9 pb-3.5">
      <div className="flex items-center justify-between">
        <span className="text-indigo text-[9px] font-semibold">চিন্তু</span>
        <div className="flex gap-0.75">
          {[0, 1, 2].map((i) => (
            <span key={i} className="bg-ink-faint h-0.75 w-0.75 rounded-full" />
          ))}
        </div>
      </div>

      <div className="border-line mt-3 overflow-hidden rounded-lg border bg-linear-to-br from-[#1a2340] to-[#101a30] p-3">
        <div className="text-indigo/80 text-[7px] tracking-wider uppercase">গল্প</div>
        <div className="text-ink mt-1 text-[11px] leading-tight font-semibold">বনের রাজা ও ছোট্ট খরগোশ</div>
        <div className="mt-2 space-y-1">
          {[100, 88, 94, 70].map((w, i) => (
            <div key={i} className="bg-line-strong h-0.75 rounded-full" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        {["কবিতা", "কুইজ", "ছড়া", "শোনো"].map((label, i) => (
          <div
            key={label}
            className="border-line bg-surface/60 text-ink-dim rounded-md border px-2 py-2.5 text-center text-[8px]">
            <div
              className="mx-auto mb-1 h-3.5 w-3.5 rounded"
              style={{
                background: ["#4f7dff33", "#22d3ee33", "#a78bfa33", "#34d39933"][i],
              }}
            />
            {label}
          </div>
        ))}
      </div>

      <div className="border-line bg-surface/70 mt-auto flex items-center gap-2 rounded-full border px-2.5 py-1.5">
        <motion.span
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="bg-indigo/30 text-ink grid h-4 w-4 place-items-center rounded-full text-[6px]">
          ▶
        </motion.span>
        <div className="bg-line h-0.75 flex-1 overflow-hidden rounded-full">
          <div className="bg-indigo h-full w-[58%] rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default PhoneMockChintuScreen;
