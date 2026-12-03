import { FAN_RADIUS, FAN_STEP } from "@/constants/theme";

/** Which way the arc opens: -1 is left / up, 1 is right / down. */
export type Fan = { h: -1 | 1; v: -1 | 1 };

/** The arc starts straight along the vertical and sweeps to the horizontal. */
export const seat = (i: number, fan: Fan) => {
  const rad = (i * FAN_STEP * Math.PI) / 180;
  return { x: fan.h * Math.sin(rad) * FAN_RADIUS, y: fan.v * Math.cos(rad) * FAN_RADIUS };
};
