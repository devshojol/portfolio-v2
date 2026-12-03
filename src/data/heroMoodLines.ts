/** One mood's lines, and where the bubble that carries them points. */
type MoodLines = {
  /**
   * Where the bubble points, as a share of the artboard: `x` across to the
   * head, `y` down to the top of it (for the sleeper, to the top of the "z z").
   */
  at: { x: number; y: number };
  /** Drawn as a thought bubble, with a trail of dots instead of a tail. */
  isThought?: boolean;
  lines: readonly string[];
};

/** What the hero figure says in each mood, in the order it says it. */
export const heroMoodLines: Record<"Sleeping" | "Working" | "Football" | "Gaming", MoodLines> = {
  Sleeping: {
    at: { x: 80, y: 36 },
    isThought: true,
    lines: [
      "zzz… AI took my job…",
      "Humans vs AI… we are losing…",
      "“I’ll be back.” — my laptop",
      "Don’t terminate me, I can centre a div!",
      "Five more minutes, Skynet.",
    ],
  },
  Working: {
    at: { x: 77, y: 15 },
    lines: [
      "Hey AI, do my whole job.",
      "No. Not like that. #$@%!",
      "I said FIX it, not delete it!",
      "You had ONE job, AI. @#$%!",
      "Fine. I’ll do it myself.",
    ],
  },
  Football: {
    at: { x: 78, y: 3 },
    lines: [
      "Pass! Pass! I’m open!",
      "GOOOAL!",
      "Bro, pass the ball!",
      "Ref! That was a foul!",
      "Top corner. Watch this.",
    ],
  },
  Gaming: {
    at: { x: 87, y: 14 },
    lines: [
      "Enemy ahead!",
      "Cover me, I’m reloading!",
      "Who is camping?!",
      "That was lag. Definitely lag.",
      "One more match…",
    ],
  },
};
