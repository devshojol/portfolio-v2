"use client";

import { motion } from "framer-motion";
import type { PointerEvent } from "react";

/** The round trigger of the accent picker: toggles the swatches on click and is the handle the picker is dragged by. */
const ThemeFabButton = ({
  open,
  grabbing,
  reduced,
  onPointerDown,
  onClick,
}: {
  open: boolean;
  grabbing: boolean;
  reduced: boolean;
  onPointerDown: (e: PointerEvent) => void;
  onClick: () => void;
}) => {
  return (
    <motion.button
      type="button"
      onPointerDown={onPointerDown}
      onClick={onClick}
      aria-label={open ? "Close accent picker" : "Change accent colour"}
      aria-expanded={open}
      whileHover={reduced ? undefined : { scale: 1.06 }}
      whileTap={reduced ? undefined : { scale: 0.94 }}
      className={`relative flex h-14 w-14 touch-none items-center ${grabbing ? "cursor-grabbing" : "cursor-grab"} justify-center rounded-full bg-white text-black shadow-xl ring-1 shadow-black/50 ring-black/15 focus-visible:outline-hidden`}>
      <motion.span
        animate={{ rotate: open ? 90 : 0 }}
        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 22 }}
        className="flex items-center justify-center">
        {open ? (
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            {/* Three dabs on a palette — reads as "colour" at 20px. */}
            <path
              d="M10 2.5a7.5 7.5 0 100 15c1 0 1.6-.7 1.6-1.5 0-.5-.2-.8-.5-1.1-.3-.3-.5-.7-.5-1.1 0-.8.7-1.5 1.5-1.5h1.3A4.6 4.6 0 0018 7.7C18 4.8 14.4 2.5 10 2.5z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <circle cx="6.6" cy="8.2" r="1.05" fill="currentColor" />
            <circle cx="10" cy="6.1" r="1.05" fill="currentColor" />
            <circle cx="13.4" cy="8.2" r="1.05" fill="currentColor" />
          </svg>
        )}
      </motion.span>
    </motion.button>
  );
};

export default ThemeFabButton;
