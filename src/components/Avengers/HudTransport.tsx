import { type Ref } from "react";

/** Formats scroll progress (0..1) as an mm:ss position in the 65-second cut. */
const timecode = (progress: number) => {
  const total = 65;
  const s = Math.round(progress * total);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

/** Bottom strip of the HUD: play/stop and sound buttons, timecode, playback state and the page progress bar. */
const HudTransport = ({
  visible,
  cinema,
  soundBlocked,
  progress,
  barRef,
  onToggleCinema,
  onEnableSound,
}: {
  visible: boolean;
  cinema: boolean;
  soundBlocked: boolean;
  progress: number;
  barRef: Ref<HTMLDivElement>;
  onToggleCinema: () => void;
  onEnableSound: () => void;
}) => {
  return (
    <div
      className="absolute inset-x-0 bottom-0 transition-[bottom] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ bottom: cinema ? "5vh" : 0 }}>
      <div className="flex items-end justify-between gap-4 px-5 pb-3 sm:px-8">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onToggleCinema}
            aria-pressed={cinema}
            disabled={!visible}
            className="av-mono pointer-events-auto inline-flex items-center gap-2 border border-(--gamma)/60 bg-[#04070a]/70 px-3 py-1.5 text-[10px] tracking-[0.2em] text-(--gamma-soft) uppercase backdrop-blur-[3px] transition-all duration-300 hover:bg-(--gamma) hover:text-[#04070a]">
            <span aria-hidden>{cinema ? "■" : "▶"}</span>
            {cinema ? "Stop · Esc" : "Play with sound"}
          </button>

          {cinema && soundBlocked && (
            <button
              type="button"
              onClick={onEnableSound}
              className="av-mono pointer-events-auto inline-flex items-center gap-2 border border-white/25 bg-[#04070a]/70 px-3 py-1.5 text-[10px] tracking-[0.2em] text-(--paper) uppercase backdrop-blur-[3px] transition-all duration-300 hover:border-(--gamma)/70 hover:text-(--gamma-soft)">
              <span aria-hidden>🔊</span>
              Sound
            </button>
          )}

          <span className="av-mono hidden text-[10px] tracking-[0.26em] text-(--paper-dim) uppercase sm:inline">
            <span className="text-(--gamma)">REC</span> {timecode(progress)} / 01:05
          </span>
        </div>

        <div className="av-mono text-right text-[10px] tracking-[0.26em] text-(--paper-dim) uppercase">
          {cinema ? (soundBlocked ? "Playing · silent" : "Playing · sound on") : "Battle of New York · Muted"}
        </div>
      </div>

      <div className="h-[2px] w-full bg-white/10">
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-(--gamma)"
          style={{ transform: "scaleX(0)", boxShadow: "0 0 12px rgba(163,255,60,0.65)" }}
        />
      </div>
    </div>
  );
};

export default HudTransport;
