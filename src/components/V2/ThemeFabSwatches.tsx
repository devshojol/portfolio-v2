"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ACCENTS } from "@/constants/theme";
import { type Fan, seat } from "@/utils/themeFan";

/** The accent swatches, fanned out from the button along a quarter arc while the picker is open. */
const ThemeFabSwatches = ({
  open,
  fan,
  accent,
  reduced,
  onPick,
}: {
  open: boolean;
  fan: Fan;
  accent: string;
  reduced: boolean;
  onPick: (value: string) => void;
}) => {
  return (
    <AnimatePresence>
      {open &&
        ACCENTS.map((swatch, i) => {
          const { x, y } = seat(i, fan);
          const active = swatch.value === accent;
          return (
            <motion.button
              key={swatch.value}
              type="button"
              onClick={() => onPick(swatch.value)}
              aria-label={`${swatch.name} accent`}
              aria-pressed={active}
              initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              animate={{ x, y, scale: 1, opacity: 1 }}
              exit={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              transition={
                reduced
                  ? { duration: 0.12, delay: 0 }
                  : {
                      type: "spring",
                      stiffness: 460,
                      damping: 26,
                      mass: 0.7,
                      delay: i * 0.035,
                    }
              }
              whileHover={reduced ? undefined : { scale: 1.16 }}
              whileTap={reduced ? undefined : { scale: 0.94 }}
              style={{ backgroundColor: swatch.value }}
              className={`absolute right-2 bottom-2 h-10 w-10 cursor-pointer rounded-full shadow-lg shadow-black/40 transition-[box-shadow] focus-visible:outline-hidden ${
                active ? "ring-2 ring-white ring-offset-2 ring-offset-black" : ""
              }`}
            />
          );
        })}
    </AnimatePresence>
  );
};

export default ThemeFabSwatches;
