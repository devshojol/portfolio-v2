import * as THREE from "three";
import { easeInOutCubic, easeInOutSine, easeOutCubic, easeOutExpo, linear } from "./easings";
import { type Shot } from "./keyframes";

/**
 * The camera's own track. It only orbits — the radius is fixed, so the frame
 * stays predictable enough to solve a scale for, and every zoom in the piece
 * is the sword growing rather than the lens moving.
 */
const CAMERA: Shot[] = [
  { t: 0.0, azimuth: 0, elevation: 0, roll: 0, height: 0 },
  { t: 0.23, azimuth: -8, elevation: 3, roll: -2, height: 0, ease: linear },
  { t: 0.31, azimuth: -16, elevation: 5, roll: -3, height: 0, ease: easeInOutCubic },
  { t: 0.4, azimuth: -26, elevation: 11, roll: -4, height: 0.1, ease: easeInOutSine },
  { t: 0.487, azimuth: -12, elevation: 5, roll: 3, height: 0.05, ease: easeInOutCubic },
  { t: 0.567, azimuth: 12, elevation: 4, roll: -3, height: 0.05, ease: easeInOutCubic },
  { t: 0.647, azimuth: 24, elevation: 8, roll: 4, height: 0.05, ease: easeInOutCubic },
  { t: 0.729, azimuth: 46, elevation: 28, roll: 8, height: 0, ease: easeInOutSine },
  { t: 0.815, azimuth: 10, elevation: 8, roll: 2, height: 0, ease: easeInOutCubic },
  { t: 0.857, azimuth: 0, elevation: 1, roll: 0, height: -0.05, ease: easeOutCubic },
  { t: 0.95, azimuth: -20, elevation: 6, roll: -3, height: 0.08, ease: easeInOutCubic },
  { t: 0.986, azimuth: -10, elevation: -7, roll: -1, height: -0.05, ease: easeOutExpo },
  { t: 1.0, azimuth: -7, elevation: -6, roll: 0, height: -0.04, ease: easeOutCubic },
];

/** The camera shots with angles in radians and the default easing filled in. */
export const shots = CAMERA.map((shot) => ({
  ...shot,
  azimuth: THREE.MathUtils.degToRad(shot.azimuth),
  elevation: THREE.MathUtils.degToRad(shot.elevation),
  roll: THREE.MathUtils.degToRad(shot.roll),
  ease: shot.ease ?? easeInOutCubic,
}));
