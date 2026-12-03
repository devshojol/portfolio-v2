"use client";

import { type Ref, useEffect, useRef } from "react";
import useVideoStageScrub from "@/hooks/useVideoStageScrub";
import useVideoStageSound from "@/hooks/useVideoStageSound";
import { runCinemaCut } from "@/utils/videoStageCinema";
import VideoStageSource from "./VideoStageSource";

/**
 * The two background clips, pinned behind everything and driven by scroll
 * position rather than by a clock.
 *
 * `hero.mp4` runs across the opening section; the moment its last frame lands
 * the stage cross-cuts to `all_section.mp4`, which covers every remaining
 * section. Both are muted.
 *
 * The `<video>` elements themselves are kept off-screen and the frames are
 * painted into a canvas instead. A seeked, paused video sitting under
 * semi-transparent overlays is at the mercy of the compositor — it can fail to
 * repaint, or drop out of the layer entirely — whereas a canvas is just
 * ordinary page content. Both clips are 960×540, so one canvas serves both and
 * CSS stretches it to cover.
 */
export type StageHandle = {
  /** Unlock the clips for audible playback. Must be called inside a gesture. */
  armSound: () => void;
  /** Turn the sound on mid-cut, after a blocked start. */
  enableSound: () => void;
};

/** Pinned canvas that paints the hero and all-sections clips by scroll position; see the note above `StageHandle`. */
const VideoStage = ({
  heroSrc,
  allSrc,
  cinema,
  onCinemaEnd,
  onSoundBlocked,
  ref,
}: {
  heroSrc?: string;
  allSrc?: string;
  cinema: boolean;
  onCinemaEnd: () => void;
  onSoundBlocked: () => void;
  ref?: Ref<StageHandle>;
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLVideoElement>(null);
  const allRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  /* Read inside the frame loop, which must not be rebuilt when this flips. */
  const cinemaRef = useRef(false);
  /* Which clip currently owns the sound, for a late unmute. */
  const audibleRef = useRef<HTMLVideoElement | null>(null);
  /* A short window during which the frame loop leaves the clips alone, so the
     play that unlocks them isn't aborted before it has begun. */
  const armUntilRef = useRef(0);

  useVideoStageSound(ref, { heroRef, allRef, cinemaRef, audibleRef, armUntilRef });
  useVideoStageScrub({ rootRef, heroRef, allRef, canvasRef, flashRef, cinemaRef, armUntilRef, heroSrc, allSrc });

  /**
   * Cinema mode — the inverse of the rest of the page. Instead of scroll
   * driving the playhead, the clips play at their own speed with the sound up
   * and the scroll position is written from `currentTime`, so the whole
   * portfolio travels past at the pace of the cut. Lenis is stopped for the
   * duration so the wheel can't fight it, and every exit — the end of the
   * footage, Escape, the stop button, leaving the page — runs the same
   * teardown.
   */
  useEffect(() => {
    cinemaRef.current = cinema;
    if (!cinema) return;

    const heroVideo = heroRef.current;
    const allVideo = allRef.current;
    const opening = document.getElementById("assemble");
    if (!heroVideo || !allVideo || !opening) return;

    const stop = runCinemaCut({ heroVideo, allVideo, opening, audibleRef, onCinemaEnd, onSoundBlocked });

    return () => {
      cinemaRef.current = false;
      stop();
    };
  }, [cinema, onCinemaEnd, onSoundBlocked]);

  return (
    <div ref={rootRef} id="av-stage" className="fixed inset-0 z-0 overflow-hidden bg-[#04070a]">
      {heroSrc && <VideoStageSource ref={heroRef} src={heroSrc} />}
      {allSrc && <VideoStageSource ref={allRef} src={allSrc} />}

      {/* 16:9 canvas, sized in CSS to cover whatever the viewport is */}
      <canvas
        ref={canvasRef}
        width={960}
        height={540}
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: "max(100vw, 177.8vh)",
          height: "max(100vh, 56.25vw)",
          filter: "brightness(0.86) saturate(0.98) contrast(1.04)",
        }}
      />

      {/* Readability stack, kept deliberately thin — the footage is the point.
          Legibility is carried by the text shadow on the panels instead. */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(125%_100%_at_50%_45%,transparent_28%,#04070a5c_66%,#04070ab8_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-linear-to-b from-[#04070ad9] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#04070ae0] to-transparent" />
      <div className="av-scan pointer-events-none absolute inset-0 opacity-25" />
      <div className="av-grid pointer-events-none absolute inset-0 opacity-[0.12]" />
      <div ref={flashRef} className="pointer-events-none absolute inset-0 bg-[#eaf5df] opacity-0" />
    </div>
  );
};

export default VideoStage;
