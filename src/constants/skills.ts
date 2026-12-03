/* ── Timing, as fractions of the section's scroll ──────── */

/** The three routes draw over the opening of the scroll. */
export const DRAW_END = 0.24;
/** Then the chips come in, one after another, over the rest. */
export const CHIPS_FROM = 0.28;
export const CHIPS_TO = 0.96;
/** How much of that window a single chip takes; the rest is its stagger. */
export const CHIP_SPAN = 0.22;

export const LARGE = "(min-width: 1024px)";

/**
 * Height of the pinned track. The section holds for `TRACK_VH - 100` of
 * viewport height, so 200 means the whole sequence plays across one screen of
 * scrolling; at the original 300 it held for two, which read as being stuck.
 */
export const TRACK_VH = 200;

/** Breathing room kept above and below the pinned diagram, in total. */
export const SHELL = 64;
/** Never shrink past this — below it the labels stop being readable. */
export const MIN_SCALE = 0.62;
