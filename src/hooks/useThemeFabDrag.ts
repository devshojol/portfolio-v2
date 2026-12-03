"use client";

import { useDragControls, useMotionValue } from "framer-motion";
import { type PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import { ACCENT_POSITION_KEY, FAB_EDGE } from "@/constants/theme";

/** Where the button was dropped: its distance from the nearest side and from the nearest of top and bottom. */
type Anchor = { h: "left" | "right"; dx: number; v: "top" | "bottom"; dy: number };

const isAnchor = (a: Partial<Anchor> | null): a is Anchor =>
  !!a &&
  (a.h === "left" || a.h === "right") &&
  (a.v === "top" || a.v === "bottom") &&
  Number.isFinite(a.dx) &&
  Number.isFinite(a.dy);

/**
 * Pins the button to its nearest edges with plain CSS offsets. The clamp keeps
 * it on screen at any viewport size, so nothing has to run when a phone's
 * address bar slides in or out — the browser holds it against that edge.
 */
const place = (el: HTMLElement, { h, dx, v, dy }: Anchor) => {
  const span = (offset: number, size: number) =>
    `clamp(${FAB_EDGE}px, ${Math.round(offset)}px, calc(100% - ${size + FAB_EDGE}px))`;
  el.dataset.moved = "true";
  el.style.left = h === "left" ? span(dx, el.offsetWidth) : "auto";
  el.style.right = h === "right" ? span(dx, el.offsetWidth) : "auto";
  el.style.top = v === "top" ? span(dy, el.offsetHeight) : "auto";
  el.style.bottom = v === "bottom" ? span(dy, el.offsetHeight) : "auto";
};

/** Drag state for the accent button: its drag offset, and pinning it where it was last dropped. */
const useThemeFabDrag = (onDragStart: () => void) => {
  const root = useRef<HTMLDivElement>(null);
  const [grabbing, setGrabbing] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const controls = useDragControls();
  /** Set while a drag is in flight, so the release isn't read as a click. */
  const dragged = useRef(false);

  /** Turn the drag offset into edge offsets, measured against the box fixed elements are really laid out in. */
  const drop = useCallback(() => {
    const el = root.current;
    if (!el) return;
    const was = el.getBoundingClientRect();
    // The motion values only reach the DOM on the next frame; clear the
    // transform by hand so the measurements below are of the bare box.
    x.set(0);
    y.set(0);
    el.style.transform = "none";
    Object.assign(el.style, { left: "auto", top: "auto", right: "0px", bottom: "0px" });
    const { right, bottom } = el.getBoundingClientRect();
    const anchor: Anchor = {
      h: was.left + was.width / 2 < right / 2 ? "left" : "right",
      v: was.top + was.height / 2 < bottom / 2 ? "top" : "bottom",
      dx: 0,
      dy: 0,
    };
    anchor.dx = anchor.h === "left" ? was.left : right - was.right;
    anchor.dy = anchor.v === "top" ? was.top : bottom - was.bottom;
    place(el, anchor);
    try {
      localStorage.setItem(ACCENT_POSITION_KEY, JSON.stringify(anchor));
    } catch {
      // Private mode — the position just won't survive a reload.
    }
  }, [x, y]);

  // Put the button back where it was last dropped.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(ACCENT_POSITION_KEY) ?? "null");
      if (root.current && isAnchor(saved)) place(root.current, saved);
    } catch {
      // Nothing saved, or storage is unavailable — stay in the corner.
    }
  }, []);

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
    drop();
    // The click that follows the release lands before this timer does.
    setTimeout(() => {
      dragged.current = false;
    }, 0);
  };

  /** True while a drag is in flight or has only just been released. */
  const wasDragged = () => dragged.current;

  return { root, x, y, controls, grabbing, handlePointerDown, handleDragStart, handleDragEnd, wasDragged };
};

export default useThemeFabDrag;
