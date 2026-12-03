/**
 * The moments that hit, and how they read on screen. Every impact effect —
 * slash marks, the camera kick, the shockwave, the ember burst — is derived
 * from this list and the current scroll offset, so scrubbing backwards undoes
 * them exactly instead of leaving light hanging in the frame.
 */
export const IMPACTS = [
  { t: 0.487, kind: "cut", angle: -52 },
  { t: 0.567, kind: "cut", angle: 52 },
  { t: 0.647, kind: "cut", angle: 4 },
  { t: 0.857, kind: "thrust", angle: 0 },
  { t: 0.986, kind: "slam", angle: 0 },
] as const;

export const SLAM_T = 0.986;
/** Scroll distance an impact's afterglow lasts. */
export const IMPACT_FADE = 0.05;

/** 1 at the instant of an impact, falling to 0 over `fade` of scroll. */
export const impactPulse = (offset: number, t: number, fade = IMPACT_FADE) => {
  const age = (offset - t) / fade;
  if (age < 0 || age > 1) return 0;
  return (1 - age) * (1 - age);
};
