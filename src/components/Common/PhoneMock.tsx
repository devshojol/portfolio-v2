"use client";

import { motion } from "framer-motion";
import PhoneMockChintuScreen from "./PhoneMockChintuScreen";
import PhoneMockGonitScreen from "./PhoneMockGonitScreen";

/**
 * A pure-CSS device frame with a stylised screen per project.
 * No screenshots needed — swap in real ones later by dropping an
 * <Image /> inside the screen div.
 */
const PhoneMock = ({ variant }: { variant: "gonit" | "chintu" }) => {
  return (
    <div className="relative mx-auto w-47.5 shrink-0 sm:w-52.5">
      {/* glow */}
      <div
        className="absolute -inset-8 -z-10 rounded-[3rem] opacity-45 blur-3xl"
        style={{
          background:
            variant === "gonit"
              ? "radial-gradient(circle at 50% 35%, #22d3ee55, transparent 70%)"
              : "radial-gradient(circle at 50% 35%, #4f7dff55, transparent 70%)",
        }}
      />

      <motion.div
        initial={{ rotateY: -14, rotateX: 6 }}
        whileHover={{ rotateY: -4, rotateX: 2, y: -6 }}
        transition={{ type: "spring", stiffness: 160, damping: 18 }}
        style={{ transformPerspective: 900 }}
        className="border-line-strong to-surface relative rounded-4xl border bg-linear-to-b from-[#131c2e] p-1.5 shadow-[0_30px_60px_-25px_#000]">
        <div className="relative aspect-9/19 overflow-hidden rounded-[1.6rem] bg-[#050a14]">
          {/* notch */}
          <div className="absolute top-2 left-1/2 z-20 h-4.5 w-15.5 -translate-x-1/2 rounded-full bg-[#0a0f1a]" />

          {variant === "gonit" ? <PhoneMockGonitScreen /> : <PhoneMockChintuScreen />}

          {/* screen sheen */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,#ffffff14,transparent_38%,transparent_62%,#ffffff08)]" />
        </div>
      </motion.div>
    </div>
  );
};

export default PhoneMock;
