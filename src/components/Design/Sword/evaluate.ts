import * as THREE from "three";
import { shots } from "./cameraTrack";
import { BLADE_AXIS, CAMERA_DISTANCE } from "./constants";
import { track } from "./swordTrack";

/** Finds the pair of keyframes surrounding `t` and how far between them it falls (0..1). */
const segment = <T extends { t: number }>(keys: T[], t: number) => {
  let i = keys.length - 2;
  while (i > 0 && t < keys[i].t) i--;
  const a = keys[i];
  const b = keys[i + 1];
  const span = b.t - a.t;
  return { a, b, u: span > 0 ? THREE.MathUtils.clamp((t - a.t) / span, 0, 1) : 1 };
};

export type SwordPose = {
  /** Hand position — the rig's own origin. */
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
  /** Unit vector the blade points along, in world space. */
  direction: THREE.Vector3;
  scale: number;
};

/** Creates a reusable pose object for `evaluateSword` to write into. */
export const createSwordPose = (): SwordPose => {
  return {
    position: new THREE.Vector3(),
    quaternion: new THREE.Quaternion(),
    direction: new THREE.Vector3(0, 1, 0),
    scale: 1,
  };
};

const twist = new THREE.Quaternion();

/** Samples the sword track. Writes into `out` to stay allocation-free. */
export const evaluateSword = (offset: number, out: SwordPose): SwordPose => {
  const { a, b, u: raw } = segment(track, THREE.MathUtils.clamp(offset, 0, 1));
  const u = b.ease(raw);

  out.scale = THREE.MathUtils.lerp(a.scale, b.scale, u);

  // Direction takes the short arc — no swing needs the long way round — while
  // the roll is applied afterwards about the blade's own axis, so it can wind
  // through several turns without the slerp cancelling it out.
  out.quaternion.slerpQuaternions(a.quaternion, b.quaternion, u);
  twist.setFromAxisAngle(BLADE_AXIS, THREE.MathUtils.lerp(a.roll, b.roll, u));
  out.quaternion.multiply(twist);
  out.direction.copy(BLADE_AXIS).applyQuaternion(out.quaternion);

  // Poses name where a point *along the blade* sits, so the hand is derived —
  // that is what lets a cut pivot near the balance point and stay in frame.
  const focus = THREE.MathUtils.lerp(a.focus, b.focus, u);
  out.position
    .copy(out.direction)
    .multiplyScalar(-focus * out.scale)
    .addScaledVector(a.centre, 1 - u)
    .addScaledVector(b.centre, u);

  return out;
};

export type CameraShot = {
  position: THREE.Vector3;
  target: THREE.Vector3;
  roll: number;
};

/** Creates a reusable shot object for `evaluateShot` to write into. */
export const createShot = (): CameraShot => {
  return { position: new THREE.Vector3(), target: new THREE.Vector3(), roll: 0 };
};

/** Samples the camera track. */
export const evaluateShot = (offset: number, out: CameraShot): CameraShot => {
  const { a, b, u: raw } = segment(shots, THREE.MathUtils.clamp(offset, 0, 1));
  const u = b.ease(raw);

  const azimuth = THREE.MathUtils.lerp(a.azimuth, b.azimuth, u);
  const elevation = THREE.MathUtils.lerp(a.elevation, b.elevation, u);
  const height = THREE.MathUtils.lerp(a.height, b.height, u);
  out.roll = THREE.MathUtils.lerp(a.roll, b.roll, u);

  out.target.set(0, height, 0);
  out.position.set(
    CAMERA_DISTANCE * Math.cos(elevation) * Math.sin(azimuth),
    height + CAMERA_DISTANCE * Math.sin(elevation),
    CAMERA_DISTANCE * Math.cos(elevation) * Math.cos(azimuth)
  );

  return out;
};
