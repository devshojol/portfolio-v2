import type { CSSProperties } from "react";

export const ANALOG_CLOCK_TICKS = Array.from({ length: 60 }, (_, i) => i);

export const ANALOG_CLOCK_NUMERALS: { n: string; style: CSSProperties }[] = [
  { n: "12", style: { top: "9%", left: "50%", transform: "translateX(-50%)" } },
  { n: "3", style: { top: "50%", right: "9%", transform: "translateY(-50%)" } },
  { n: "6", style: { bottom: "9%", left: "50%", transform: "translateX(-50%)" } },
  { n: "9", style: { top: "50%", left: "9%", transform: "translateY(-50%)" } },
];
