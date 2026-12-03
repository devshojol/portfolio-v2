import { MOUNTAIN_VB_H, MOUNTAIN_VB_W, type MountainLayerSpec } from "@/constants/mountainBackdrop";

/** Deterministic PRNG so the ridges are identical on server, client and reload. */
const mulberry32 = (seed: number) => {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** Smoothly interpolated value noise over `lattice` cells, sampled at t in [0,1]. */
const makeNoise = (seed: number, lattice: number) => {
  const rand = mulberry32(seed);
  const values = Array.from({ length: lattice + 2 }, () => rand());
  return (t: number) => {
    const x = t * lattice;
    const i = Math.floor(x);
    const f = x - i;
    const smooth = f * f * (3 - 2 * f);
    const a = values[i] ?? 0;
    const b = values[i + 1] ?? 0;
    return a + (b - a) * smooth;
  };
};

/** Builds the top polyline and the closed fill path for one range. */
export const buildLayer = (spec: MountainLayerSpec) => {
  const coarse = makeNoise(spec.seed, 9);
  const mid = makeNoise(spec.seed + 101, 24);
  const fine = makeNoise(spec.seed + 202, 60);

  const points: string[] = [];
  for (let i = 0; i <= spec.steps; i++) {
    const t = i / spec.steps;
    const d = (t - spec.peakX) / spec.spread;
    const envelope = Math.exp(-d * d * 2.1);
    // Ridged noise (folded around its midpoint) gives sharp crests instead of
    // the rounded blobs plain value noise produces.
    const ridged = 1 - Math.abs(2 * mid(t) - 1);
    const h = envelope * (0.6 + 0.4 * (0.5 * coarse(t) + 0.5 * ridged)) + 0.07 * fine(t);
    const x = t * MOUNTAIN_VB_W;
    const y = spec.baseline - spec.height * h;
    points.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const line = points.join(" ");
  return { line, fill: `${line} L${MOUNTAIN_VB_W},${MOUNTAIN_VB_H} L0,${MOUNTAIN_VB_H} Z` };
};
