"use client";

import useAnalogClockHands from "@/hooks/useAnalogClockHands";
import { cn } from "@/utils/cn";
import AnalogClockHands from "./AnalogClockHands";
import AnalogClockMarks from "./AnalogClockMarks";
import DragAble from "./DragAble";

/** Analog clock on the visitor's local time, with an optional digital readout and a sweeping or ticking second hand. */
const AnalogClock = ({
  className,
  size = 220,
  smooth = true,
  showDigital = true,
}: {
  className?: string;
  /** Diameter in px — every part of the dial scales from this. */
  size?: number;
  /** Sweeping second hand (rAF) vs. a discrete one-second step. */
  smooth?: boolean;
  showDigital?: boolean;
}) => {
  const { hour, minute, second, digital, ready } = useAnalogClockHands(smooth);

  return (
    <DragAble className={cn("flex flex-col items-center gap-3", className)}>
      {/* bezel */}
      <div
        role="img"
        aria-label="Analog clock showing local time"
        className="from-line-strong to-line relative rounded-full bg-linear-to-b"
        style={{ width: size, height: size, padding: Math.max(3, size * 0.026) }}>
        {/* dial */}
        <div
          className="relative h-full w-full overflow-hidden rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 16%, var(--color-elevated), var(--color-surface) 48%, var(--color-void) 100%)",
            boxShadow: [
              "inset 0 1px 0 rgba(255,255,255,0.05)",
              `inset 0 0 ${size * 0.18}px rgba(0,0,0,0.7)`,
              `0 ${size * 0.08}px ${size * 0.2}px -${size * 0.08}px rgba(0,0,0,0.85)`,
              `0 0 ${size * 0.3}px -${size * 0.14}px var(--color-accent)`,
            ].join(", "),
          }}>
          <AnalogClockMarks size={size} />

          {/* hands — hidden until the first client tick so they never flash at 12:00 */}
          <AnalogClockHands size={size} ready={ready} hourRef={hour} minuteRef={minute} secondRef={second} />

          {/* centre cap */}
          <div
            className="bg-night ring-accent absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-1"
            style={{ width: size * 0.062, height: size * 0.062 }}
          />
          <div
            className="bg-accent absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ width: size * 0.022, height: size * 0.022 }}
          />
        </div>
      </div>

      {showDigital && (
        <time
          ref={digital}
          className="text-ink-dim font-mono text-xs tracking-[0.18em] tabular-nums"
          suppressHydrationWarning
        />
      )}
    </DragAble>
  );
};

export default AnalogClock;
