"use client";

import { type RefObject } from "react";
import { CLIPS } from "@/constants/avengers";
import { gsap, ScrollTrigger, useGSAP } from "@/utils/gsap";
import { drawStageFrame, seekVideo } from "@/utils/videoStage";

type StageScrub = {
  rootRef: RefObject<HTMLDivElement | null>;
  heroRef: RefObject<HTMLVideoElement | null>;
  allRef: RefObject<HTMLVideoElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  flashRef: RefObject<HTMLDivElement | null>;
  cinemaRef: RefObject<boolean>;
  armUntilRef: RefObject<number>;
  heroSrc?: string;
  allSrc?: string;
};

/** Drives both stage clips from scroll position and repaints their frames into the canvas every animation frame. */
const useVideoStageScrub = ({
  rootRef,
  heroRef,
  allRef,
  canvasRef,
  flashRef,
  cinemaRef,
  armUntilRef,
  heroSrc,
  allSrc,
}: StageScrub) => {
  useGSAP(
    () => {
      const heroVideo = heroRef.current;
      const allVideo = allRef.current;
      const canvas = canvasRef.current;
      const opening = document.getElementById("assemble");
      const story = document.getElementById("av-story");
      if (!heroVideo || !allVideo || !canvas || !opening || !story || !heroSrc || !allSrc) return;

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      /* Scroll writes the wanted playhead here; the frame loop below is what
         actually moves the videos. */
      const state = { hero: 0, all: 0, mix: 0 };

      /* Whether a clip has ever decoded a frame — which is the real question
         for `drawImage`, and the only one worth asking. `readyState` is not:
         while a video is being seeked continuously it sits at HAVE_METADATA,
         so gating the paint on HAVE_CURRENT_DATA meant nothing was drawn for
         the whole length of a fast scroll, and the picture only resumed once
         the scrolling stopped and the state climbed back. The frames were
         there throughout. */
      let heroPrimed = heroVideo.readyState >= 2;
      let allPrimed = allVideo.readyState >= 2;
      const primeHero = () => {
        heroPrimed = true;
      };
      const primeAll = () => {
        allPrimed = true;
      };
      heroVideo.addEventListener("loadeddata", primeHero);
      allVideo.addEventListener("loadeddata", primeAll);

      gsap.to(state, {
        hero: CLIPS.hero.duration,
        ease: "none",
        scrollTrigger: {
          trigger: opening,
          start: "top top",
          end: "bottom bottom",
          /* `true` rather than a number: a numeric scrub is a second lag on
             top of Lenis's own smoothing, and that tail read as the footage
             carrying on playing after the scroll had already stopped. */
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      /* `story top / viewport bottom` is the same scroll position as the
         opening section's end, so the second clip picks up exactly where the
         first one stops. */
      gsap.to(state, {
        all: CLIPS.all.duration,
        ease: "none",
        scrollTrigger: {
          trigger: story,
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      /* Repainted unconditionally. Uploading a decoded 960×540 frame costs
         about what a playing video does anyway, and skipping repaints on the
         basis of `currentTime` is unsound: that property jumps the moment it
         is assigned while the picture only arrives when the decode lands, so
         any "nothing changed" test ends up showing the frame before last. The
         only thing still guarded is the clear — with no decoded frame to put
         down, the previous one is left standing rather than flashing the
         background through. */
      /* Outside a cut these elements are frame sources, not playing video, and
         that has to be asserted rather than assumed: priming deliberately
         starts playback to force the first decode, and a muted element can be
         resumed by the browser on its own. Left running, it drifts away from
         the scroll position it is supposed to be pinned to. Gated on the clip
         having produced a frame so the priming play is never cut short. */
      const park = (video: HTMLVideoElement, primed: boolean) => {
        if (performance.now() < armUntilRef.current) return;
        if (primed && !video.paused) video.pause();
      };

      const paint = () => {
        /* In cinema mode the clips run on their own clock and the page is
           scrolled to follow them, so the scroll-driven playhead stands down. */
        if (!cinemaRef.current) {
          park(heroVideo, heroPrimed);
          park(allVideo, allPrimed);
          seekVideo(heroVideo, state.hero);
          seekVideo(allVideo, state.all);
        }

        const drawHero = state.mix < 0.999 && heroPrimed;
        const drawAll = state.mix > 0.001 && allPrimed;

        if (drawHero || drawAll) {
          drawStageFrame(ctx, canvas, drawHero ? heroVideo : null, drawAll ? allVideo : null, state.mix);
        }

        frame = requestAnimationFrame(paint);
      };
      let frame = requestAnimationFrame(paint);

      const handoff = ScrollTrigger.create({
        trigger: opening,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          state.mix = gsap.utils.clamp(0, 1, (self.progress - 0.88) / 0.12);
          /* A short blow-out at the cut, peaking mid-crossfade. */
          gsap.set(flashRef.current, { opacity: Math.sin(state.mix * Math.PI) * 0.18 });
        },
      });

      return () => {
        cancelAnimationFrame(frame);
        handoff.kill();
        heroVideo.removeEventListener("loadeddata", primeHero);
        allVideo.removeEventListener("loadeddata", primeAll);
      };
    },
    { scope: rootRef, dependencies: [heroSrc, allSrc] }
  );
};

export default useVideoStageScrub;
