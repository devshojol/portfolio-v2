import * as THREE from "three";

/** The blade axis in the rig's local frame — `SwordModel` stands the GLB up. */
export const BLADE_AXIS = new THREE.Vector3(0, 1, 0);
export const UP = new THREE.Vector3(0, 1, 0);

/** Distances from the hand, along the blade, in the rig's local units. */
export const POMMEL = -0.25;
export const BLADE_TIP = 1.75;
/** Balance point — poses pivot here by default, which keeps the sword framed. */
export const BLADE_CENTRE = 0.75;
/** Inner edge of the swipe ribbon: close to the tip, so it stays a glint. */
export const TRAIL_INNER = 1.42;

/** Fixed camera radius. Zoom comes from pose scale, so framing stays solvable. */
export const CAMERA_DISTANCE = 6.4;
export const CAMERA_FOV = 32;
