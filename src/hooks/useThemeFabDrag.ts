"use client";

import { useDragControls, useMotionValue } from "framer-motion";
import { type PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import { ACCENT_POSITION_KEY, FAB_EDGE } from "@/constants/theme";

/** Drag state for the accent button: its offset, where it was last dropped, and keeping it inside the viewport. */
const useThemeFabDrag = (onDragStart: () => void) => {
  const root = useRef<HTMLDivElement>(null);
  const bounds = useRef<HTMLDivElement>(null);
  const [grabbing, setGrabbing] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const controls = useDragControls();
  /** Set while a drag is in flight, so the release isn't read as a click. */
  const dragged = useRef(false);

  /** Nudge the button back inside the viewport if it has ended up outside. */
  const keepInView = useCallback(() => {
    const box = root.current?.getBoundingClientRect();
    if (!box) return;
    if (box.left < FAB_EDGE) x.set(x.get() + FAB_EDGE - box.left);
    else if (box.right > window.innerWidth - FAB_EDGE) x.set(x.get() + window.innerWidth - FAB_EDGE - box.right);
    if (box.top < FAB_EDGE) y.set(y.get() + FAB_EDGE - box.top);
    else if (box.bottom > window.innerHeight - FAB_EDGE) y.set(y.get() + window.innerHeight - FAB_EDGE - box.bottom);
  }, [x, y]);

  /**
   * The corner anchor sits lower while the hero is on screen (hero-moods.css),
   * which would make a dropped button jump as the page scrolls. Marking it as
   * moved pins the anchor; the offset absorbs the difference so the button
   * doesn't shift under the pointer.
   */
  const pin = useCallback(() => {
    const el = root.current;
    if (!el || el.dataset.moved) return;
    const before = el.getBoundingClientRect().top;
    el.dataset.moved = "true";
    y.set(y.get() + before - el.getBoundingClientRect().top);
  }, [y]);

  // Put the button back where it was last dropped, and keep it on screen
  // when the window changes size.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(ACCENT_POSITION_KEY) ?? "null");
      if (Number.isFinite(saved?.x) && Number.isFinite(saved?.y)) {
        if (root.current) root.current.dataset.moved = "true";
        x.set(saved.x);
        y.set(saved.y);
      }
    } catch {
      // Nothing saved, or storage is unavailable — stay in the corner.
    }
    keepInView();
    window.addEventListener("resize", keepInView);
    return () => window.removeEventListener("resize", keepInView);
  }, [x, y, keepInView]);

  const handlePointerDown = (e: PointerEvent) => {
    dragged.current = false;
    controls.start(e);
  };

  const handleDragStart = () => {
    dragged.current = true;
    setGrabbing(true);
    onDragStart();
  };

  const handleDragEnd = () => {
    setGrabbing(false);
    // The click that follows the release lands before this timer does.
    setTimeout(() => {
      dragged.current = false;
      pin();
      keepInView();
      try {
        localStorage.setItem(ACCENT_POSITION_KEY, JSON.stringify({ x: x.get(), y: y.get() }));
      } catch {
        // Private mode — the position just won't survive a reload.
      }
    }, 0);
  };

  /** True while a drag is in flight or has only just been released. */
  const wasDragged = () => dragged.current;

  return { root, bounds, x, y, controls, grabbing, handlePointerDown, handleDragStart, handleDragEnd, wasDragged };
};

export default useThemeFabDrag;
