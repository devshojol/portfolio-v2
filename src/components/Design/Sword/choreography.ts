/** The sword performance's public surface — each concern lives in its own module beside this one. */
export { BLADE_CENTRE, BLADE_TIP, CAMERA_DISTANCE, CAMERA_FOV, POMMEL, TRAIL_INNER } from "./constants";
export { type Ease } from "./easings";
export { type CameraShot, createShot, createSwordPose, evaluateShot, evaluateSword, type SwordPose } from "./evaluate";
export { fitToViewport } from "./fit";
export { IMPACT_FADE, impactPulse, IMPACTS, SLAM_T } from "./impacts";
export { moveIndexAt, MOVES } from "./moves";
