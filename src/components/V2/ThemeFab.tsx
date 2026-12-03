"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import useThemeAccent from "@/hooks/useThemeAccent";
import useThemeFabDrag from "@/hooks/useThemeFabDrag";
import type { Fan } from "@/utils/themeFan";
import ThemeFabButton from "./ThemeFabButton";
import ThemeFabSwatches from "./ThemeFabSwatches";

/**
 * Radial accent picker, pinned to the corner.
 *
 * The swatches fan out from the button along a quarter arc that always opens
 * towards the middle of the viewport, so nothing is ever clipped by an edge
 * the way a full ring would be.
 *
 * The button can be grabbed and dropped anywhere on screen; where it was left
 * is remembered alongside the accent.
 *
 * Picking writes `--v2-accent-pick` on the root element. `.v2` reads it as the
 * source for `--v2-accent`, so one variable repaints the hero field, the
 * contact panel, every rule of the skills diagram and all the small accents
 * at once.
 */

export { ACCENTS } from "@/constants/theme";

/** Draggable floating button that fans out the accent swatches and applies the pick; see the note atop this file. */
const ThemeFab = () => {
  const [open, setOpen] = useState(false);
  const { root, bounds, x, y, controls, grabbing, handlePointerDown, handleDragStart, handleDragEnd, wasDragged } =
    useThemeFabDrag(() => setOpen(false));
  const { accent, apply } = useThemeAccent();
  const reduced = usePrefersReducedMotion();
  const [fan, setFan] = useState<Fan>({ h: -1, v: -1 });

  /** Open the arc away from whichever edges the button sits nearest. */
  const aim = useCallback(() => {
    const box = root.current?.getBoundingClientRect();
    if (!box) return;
    setFan({
      h: box.left + box.width / 2 > window.innerWidth / 2 ? -1 : 1,
      v: box.top + box.height / 2 > window.innerHeight / 2 ? -1 : 1,
    });
  }, [root]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open, root]);

  return (
    <>
      <div ref={bounds} aria-hidden="true" className="pointer-events-none fixed inset-2 z-50" />
      <motion.div
        ref={root}
        drag
        dragListener={false}
        dragControls={controls}
        dragConstraints={bounds}
        dragElastic={0}
        dragMomentum={false}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        style={{ x, y }}
        className="v2-theme-picker fixed right-5 bottom-16 z-50 md:right-8">
        <ThemeFabSwatches open={open} fan={fan} accent={accent} reduced={reduced} onPick={apply} />

        <ThemeFabButton
          open={open}
          grabbing={grabbing}
          reduced={reduced}
          onPointerDown={handlePointerDown}
          onClick={() => {
            if (wasDragged()) return;
            if (!open) aim();
            setOpen((v) => !v);
          }}
        />
      </motion.div>
    </>
  );
};

export default ThemeFab;
