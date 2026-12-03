import { type Ease } from "./easings";

export type Pose = {
  /** Scroll offset (0..1) this pose is reached at. */
  t: number;
  /** Where the blade points. Normalised on load, so these can be eyeballed. */
  dir: [number, number, number];
  /**
   * Twist about the blade axis, in degrees. A plain scalar rather than part of
   * `dir` so a flourish can wind past 360° — slerp would take the short way
   * round and swallow the spin whole.
   */
  roll: number;
  /** Where the point named by `focus` sits in world space. */
  centre: [number, number, number];
  scale: number;
  /**
   * Which point along the blade `centre` positions, measured from the hand.
   * Defaults to the balance point, which is what keeps a swinging sword inside
   * the frame; the opening pan slides it from pommel to tip to travel the
   * length of the blade.
   */
  focus?: number;
  /** Easing used to travel *into* this pose. */
  ease?: Ease;
};

export type Shot = {
  t: number;
  /** Degrees around the sword. 0 looks straight down -Z at it. */
  azimuth: number;
  /** Degrees above the sword; negative looks up at it. */
  elevation: number;
  /** Horizon tilt, in degrees. */
  roll: number;
  /** Height of the point the camera aims at. */
  height: number;
  ease?: Ease;
};
