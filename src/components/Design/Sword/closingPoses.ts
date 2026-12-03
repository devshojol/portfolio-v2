import { easeInCubic, easeInOutCubic, easeInOutSine, easeOutCubic, easeOutExpo, linear } from "./easings";
import { type Pose } from "./keyframes";

/** The second half of the sword track: the flat spin, the thrust at the lens, and the slam. */
export const CLOSING_POSES: Pose[] = [
  // ── A full flat turn: four quarter keys, because a direction slerp always
  //    takes the short arc and would otherwise unwind the spin ─────────────
  {
    t: 0.675,
    dir: [1, 0.06, 0.02],
    roll: 470,
    centre: [0, 0.04, 0],
    scale: 1.05,
    ease: easeInCubic,
  },
  { t: 0.702, dir: [0.02, 0.06, -1], roll: 560, centre: [0, 0.04, 0], scale: 1.05, ease: linear },
  { t: 0.729, dir: [-1, 0.06, -0.02], roll: 650, centre: [0, 0.04, 0], scale: 1.05, ease: linear },
  { t: 0.756, dir: [-0.02, 0.06, 1], roll: 740, centre: [0, 0.04, 0], scale: 1.05, ease: linear },
  {
    t: 0.783,
    dir: [1, 0.06, 0.02],
    roll: 830,
    centre: [0, 0.04, 0],
    scale: 1.05,
    ease: easeOutCubic,
  },

  // ── Coil, then drive it at the lens ─────────────────────────────────────
  {
    t: 0.815,
    dir: [0.12, 0.26, -0.96],
    roll: 860,
    centre: [0.24, 0.04, -0.55],
    scale: 1.0,
    ease: easeInOutCubic,
  },
  {
    t: 0.857,
    dir: [0.02, 0.06, 1],
    roll: 872,
    centre: [0, -0.06, 3.0],
    scale: 1.0,
    ease: easeOutExpo,
  },

  // ── Whip overhead and slam, tip first ───────────────────────────────────
  {
    t: 0.9,
    dir: [0.18, 0.94, 0.28],
    roll: 1080,
    centre: [0.12, 0.12, 0],
    scale: 1.0,
    ease: easeOutCubic,
  },
  {
    t: 0.95,
    dir: [0.05, 1, 0.02],
    roll: 1160,
    centre: [0, 0.3, 0],
    scale: 1.05,
    ease: easeInOutSine,
  },
  {
    t: 0.986,
    dir: [0.06, -1, 0.04],
    roll: 1190,
    centre: [0, -0.12, 0],
    scale: 1.1,
    ease: easeOutExpo,
  },
  {
    t: 1.0,
    dir: [0.02, -1, 0.02],
    roll: 1192,
    centre: [0, -0.08, 0],
    scale: 1.1,
    ease: easeOutCubic,
  },
];
