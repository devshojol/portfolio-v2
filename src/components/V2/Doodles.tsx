/**
 * Hand-drawn-feeling line art, in the same register as the reference's
 * white-on-accent figures. Everything is stroked with the same weight and
 * round joins so the set reads as one hand.
 */

const S = {
  fill: "#ffffff",
  stroke: "#000000",
  strokeWidth: 5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Shirt, shorts, legs and shoes — identical across every mood. */
const BODY = (
  <>
    <path d="M100 74c-19 0-28 11-28 26l-2 36c0 9 9 13 30 13s30-4 30-13l-2-36c0-15-9-26-28-26z" />
    <path d="M72 148l-2 30h21l9-20 9 20h21l-2-30z" />
    <path fill="none" d="M85 178v54M115 178v54" />
    <path d="M73 232h20v12H71zM107 232h20v12h-22z" />
  </>
);

const HEAD = (
  <>
    <circle cx="100" cy="46" r="21" />
    <path fill="none" d="M86 33c6-8 22-8 28 0" />
  </>
);

/** Mood 0 — hands on hips. */
const Hips = () => {
  return (
    <g {...S}>
      {HEAD}
      {BODY}
      <path fill="none" d="M74 92l-20 26 20 22" />
      <path fill="none" d="M126 92l20 26-20 22" />
    </g>
  );
};

/** Mood 1 — phone up. */
const OnPhone = () => {
  return (
    <g {...S}>
      {HEAD}
      {BODY}
      <path fill="none" d="M74 92l-12 44" />
      <path fill="none" d="M126 92l24 14" />
      <rect x="142" y="80" width="24" height="36" rx="5" />
      <path fill="none" d="M150 88h8" />
    </g>
  );
};

/** Mood 2 — coffee. */
const Coffee = () => {
  return (
    <g {...S}>
      {HEAD}
      {BODY}
      <path fill="none" d="M74 92l-12 44" />
      <path fill="none" d="M126 92l22 26" />
      <path d="M136 116h30l-4 28h-22z" />
      <path fill="none" d="M166 122c9 0 11 12 1 13" />
      <path fill="none" d="M144 106c4-6-2-9 2-15M156 106c4-6-2-9 2-15" />
    </g>
  );
};

/** Mood 3 — stretch. */
const Stretch = () => {
  return (
    <g {...S}>
      {HEAD}
      {BODY}
      <path fill="none" d="M74 92L56 46" />
      <path fill="none" d="M126 92l18-46" />
      <path fill="none" d="M44 34h-8M50 22l-5-6M62 30l-2-9" />
      <path fill="none" d="M156 34h8M150 22l5-6M138 30l2-9" />
    </g>
  );
};

export const MOODS = [Hips, OnPhone, Coffee, Stretch];

/** Draws the line-art figure for the given mood index, wrapping around the list. */
export const MoodFigure = ({ index, className }: { index: number; className?: string }) => {
  const Scene = MOODS[index % MOODS.length];
  return (
    <svg viewBox="0 0 200 260" className={className} aria-hidden="true">
      <Scene />
    </svg>
  );
};

export { default as DoodleRow } from "./DoodlesRow";
