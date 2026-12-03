import * as THREE from "three";
import { CLOSING_POSES } from "./closingPoses";
import { BLADE_AXIS, BLADE_CENTRE } from "./constants";
import { easeInOutCubic } from "./easings";
import { type Pose } from "./keyframes";
import { OPENING_POSES } from "./openingPoses";

/**
 * The performance, in scroll order:
 *
 *  0.00 – 0.23  a close dolly along the blade, pommel to tip
 *  0.23 – 0.40  pull back to the whole sword, then stand it up
 *  0.40 – 0.66  three snap cuts — down-left, down-right, flat — leaving an X
 *  0.66 – 0.78  the blade goes flat and spins a full turn, drawing a disc
 *  0.78 – 0.87  coil back and drive the tip at the lens
 *  0.87 – 1.00  whip overhead and slam it down, tip first
 *
 * Cuts land on short segments with `easeOutExpo` so the tip crosses its arc in
 * a handful of frames: that speed is what the trail, the flare and the camera
 * kick all read as impact.
 */
const SWORD: Pose[] = [...OPENING_POSES, ...CLOSING_POSES];

/** The sword poses with directions normalised, angles in radians and defaults filled in. */
export const track = SWORD.map((pose) => {
  const dir = new THREE.Vector3(...pose.dir).normalize();
  return {
    ...pose,
    dir,
    quaternion: new THREE.Quaternion().setFromUnitVectors(BLADE_AXIS, dir),
    centre: new THREE.Vector3(...pose.centre),
    roll: THREE.MathUtils.degToRad(pose.roll),
    focus: pose.focus ?? BLADE_CENTRE,
    ease: pose.ease ?? easeInOutCubic,
  };
});
