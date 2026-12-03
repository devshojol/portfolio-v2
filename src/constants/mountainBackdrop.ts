export const MOUNTAIN_VB_W = 1920;
export const MOUNTAIN_VB_H = 900;

export type MountainLayerSpec = {
  seed: number;
  /** Horizontal position of the massif's summit, 0–1 across the frame. */
  peakX: number;
  height: number;
  spread: number;
  baseline: number;
  /** Segment count — kept low so ridges stay faceted rather than smooth. */
  steps: number;
  fill: string;
  /** Parallax travel in viewBox units at full pointer deflection. */
  shift: number;
  rim?: boolean;
};

// Back to front. Distant ranges sit lighter (atmospheric haze against the
// near-black sky); the foreground hills drop darker again to frame the page.
export const MOUNTAIN_LAYERS: MountainLayerSpec[] = [
  // Far range — the tall central massif, palest against the sky.
  {
    seed: 11,
    peakX: 0.47,
    height: 430,
    spread: 0.31,
    baseline: 720,
    steps: 150,
    fill: "#101c31",
    shift: 14,
    rim: true,
  },
  // Second summit, slightly right and lower.
  {
    seed: 27,
    peakX: 0.61,
    height: 350,
    spread: 0.24,
    baseline: 745,
    steps: 140,
    fill: "#0d1727",
    shift: 23,
    rim: true,
  },
  // Mid shoulder sweeping left.
  { seed: 43, peakX: 0.33, height: 250, spread: 0.34, baseline: 780, steps: 130, fill: "#0b1220", shift: 35 },
  // Near hills, low and wide.
  { seed: 59, peakX: 0.12, height: 150, spread: 0.42, baseline: 830, steps: 120, fill: "#080e19", shift: 48 },
  // Foreground lip that grounds the bottom of the frame.
  { seed: 71, peakX: 0.74, height: 105, spread: 0.48, baseline: 880, steps: 110, fill: "#050910", shift: 64 },
];
