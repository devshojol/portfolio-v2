/** Captions for the HUD — `until` is the scroll offset the beat ends at. */
export const MOVES = [
  { until: 0.29, jp: "刃", label: "The blade — hilt to tip" },
  { until: 0.41, jp: "覚醒", label: "Awaken" },
  { until: 0.51, jp: "一の太刀", label: "First cut" },
  { until: 0.59, jp: "二の太刀", label: "Second cut" },
  { until: 0.665, jp: "三の太刀", label: "Third cut" },
  { until: 0.795, jp: "螺旋", label: "Spiral" },
  { until: 0.875, jp: "突き", label: "Thrust" },
  { until: 1.01, jp: "断", label: "Slam" },
] as const;

/** Index into `MOVES` of the move playing at the given scroll offset. */
export const moveIndexAt = (offset: number): number => {
  const i = MOVES.findIndex((m) => offset < m.until);
  return i === -1 ? MOVES.length - 1 : i;
};
