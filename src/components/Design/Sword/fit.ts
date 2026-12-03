import * as THREE from "three";
import { BLADE_TIP, CAMERA_DISTANCE, POMMEL, UP } from "./constants";
import { createShot, createSwordPose, evaluateShot, evaluateSword } from "./evaluate";

/**
 * How far the performance reaches on screen, measured rather than guessed.
 *
 * Poses and camera moves are authored in loose units, so instead of hand-fitting
 * them to one window shape the two tracks are sampled together at load — every
 * blade end pushed through that frame's view — and the rig then scales itself by
 * how the real viewport compares. The piece fills a wide window and still fits a
 * narrow one, with no swing wandering out of shot.
 */
const measureReach = () => {
  const pose = createSwordPose();
  const shot = createShot();
  const end = new THREE.Vector3();
  const view = new THREE.Matrix4();
  const orientation = new THREE.Quaternion();

  let x = 0;
  let y = 0;

  // The opening dolly is meant to overflow the frame, so it is left out.
  const from = 0.3;
  for (let i = 0; i <= 400; i++) {
    const t = from + (1 - from) * (i / 400);
    evaluateSword(t, pose);
    evaluateShot(t, shot);

    view.lookAt(shot.position, shot.target, UP);
    orientation.setFromRotationMatrix(view);
    view.makeRotationFromQuaternion(orientation).setPosition(shot.position).invert();

    for (const along of [POMMEL, BLADE_TIP]) {
      end
        .copy(pose.direction)
        .multiplyScalar(along * pose.scale)
        .add(pose.position)
        .applyMatrix4(view);

      // Undo the camera roll, then weigh the point by how much being nearer the
      // lens magnifies it — which is what makes the thrust the widest instant.
      const cos = Math.cos(-shot.roll);
      const sin = Math.sin(-shot.roll);
      const rx = end.x * cos - end.y * sin;
      const ry = end.x * sin + end.y * cos;
      const magnify = CAMERA_DISTANCE / Math.max(-end.z, 0.1);

      x = Math.max(x, Math.abs(rx) * magnify);
      y = Math.max(y, Math.abs(ry) * magnify);
    }
  }

  return { x, y };
};

let reach: { x: number; y: number } | null = null;

/** Breathing room kept around the widest moment. */
const SAFE_AREA = 0.94;
/**
 * How much of the sideways reach may cross the frame edge. The widest instant
 * is the tip at the far end of one flat sweep; letting it leave for a fraction
 * of a second buys a much larger sword everywhere else, which matters most in
 * the narrow windows where this binds.
 */
const SIDEWAYS_SLACK = 0.82;

/**
 * One number the whole scene scales by: positions, sizes and effects alike.
 * Every consumer derives it from the viewport so they cannot disagree.
 */
export const fitToViewport = (width: number, height: number) => {
  reach ??= measureReach();
  return Math.min((height * 0.5 * SAFE_AREA) / reach.y, (width * 0.5 * SAFE_AREA) / (reach.x * SIDEWAYS_SLACK));
};
