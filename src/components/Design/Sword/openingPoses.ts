import { POMMEL } from "./constants";
import { easeInOutCubic, easeInOutSine, easeOutExpo, linear } from "./easings";
import { type Pose } from "./keyframes";

/** The first half of the sword track: the dolly along the blade, the stand-up, and the three cuts. */
export const OPENING_POSES: Pose[] = [
  // ── The blade, end to end ───────────────────────────────────────────────
  { t: 0.0, dir: [1, 0.1, 0.05], roll: -8, centre: [0, -0.05, 0], scale: 5, focus: POMMEL },
  {
    t: 0.075,
    dir: [1, 0.1, 0.05],
    roll: 2,
    centre: [0, -0.05, 0],
    scale: 5,
    focus: 0.35,
    ease: easeInOutSine,
  },
  {
    t: 0.15,
    dir: [1, 0.1, 0.05],
    roll: 12,
    centre: [0, -0.05, 0],
    scale: 5,
    focus: 0.95,
    ease: linear,
  },
  {
    t: 0.225,
    dir: [1, 0.09, 0.05],
    roll: 24,
    centre: [0, -0.04, 0],
    scale: 5,
    focus: 1.72,
    ease: linear,
  },

  // ── Whole, then stood up ────────────────────────────────────────────────
  {
    t: 0.31,
    dir: [1, 0.09, 0.04],
    roll: 20,
    centre: [0, -0.02, 0],
    scale: 1.32,
    ease: easeInOutCubic,
  },
  {
    t: 0.4,
    dir: [0.06, 1, 0.02],
    roll: 190,
    centre: [0, 0.02, 0],
    scale: 1.0,
    ease: easeInOutSine,
  },

  // ── Three cuts ──────────────────────────────────────────────────────────
  { t: 0.445, dir: [0.42, 0.88, -0.2], roll: 200, centre: [0.3, 0.2, 0], scale: 1.0 },
  {
    t: 0.487,
    dir: [-0.58, -0.78, 0.22],
    roll: 214,
    centre: [-0.3, -0.12, 0.08],
    scale: 1.0,
    ease: easeOutExpo,
  },
  {
    t: 0.525,
    dir: [-0.5, 0.85, -0.18],
    roll: 320,
    centre: [-0.3, 0.2, 0],
    scale: 1.0,
    ease: easeInOutSine,
  },
  {
    t: 0.567,
    dir: [0.62, -0.75, 0.2],
    roll: 336,
    centre: [0.3, -0.12, 0.08],
    scale: 1.0,
    ease: easeOutExpo,
  },
  {
    t: 0.605,
    dir: [0.96, 0.2, -0.18],
    roll: 430,
    centre: [0.52, 0.06, 0],
    scale: 1.0,
    ease: easeInOutCubic,
  },
  {
    t: 0.647,
    dir: [-0.98, 0.06, 0.16],
    roll: 448,
    centre: [-0.5, 0.02, 0.08],
    scale: 1.0,
    ease: easeOutExpo,
  },
];
