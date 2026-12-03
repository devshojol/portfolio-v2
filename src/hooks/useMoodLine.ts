"use client";

import { useEffect, useState } from "react";

// A beat for the new pose to land, then each line is held and followed by a
// pause, so the figure isn't talking the whole time.
const FIRST_LINE_MS = 800;
const LINE_MS = 3200;
const QUIET_MS = 1500;

/** Index of the line being said right now, or null between lines; cycles through `count` lines while `isPlaying`. */
const useMoodLine = (count: number, isPlaying: boolean) => {
  const [line, setLine] = useState<number | null>(null);

  useEffect(() => {
    if (!isPlaying || !count) return;
    let next = 0;
    let timer: number;
    const say = () => {
      setLine(next % count);
      timer = window.setTimeout(hush, LINE_MS);
    };
    const hush = () => {
      setLine(null);
      next += 1;
      timer = window.setTimeout(say, QUIET_MS);
    };
    timer = window.setTimeout(say, FIRST_LINE_MS);
    return () => window.clearTimeout(timer);
  }, [count, isPlaying]);

  return line;
};

export default useMoodLine;
