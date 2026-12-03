"use client";

import { type Ref, type RefObject, useImperativeHandle } from "react";
import { type StageHandle } from "@/components/Avengers/VideoStage";

type StageSoundRefs = {
  heroRef: RefObject<HTMLVideoElement | null>;
  allRef: RefObject<HTMLVideoElement | null>;
  cinemaRef: RefObject<boolean>;
  audibleRef: RefObject<HTMLVideoElement | null>;
  armUntilRef: RefObject<number>;
};

/** Exposes the video stage's imperative sound controls (`armSound`, `enableSound`) on the forwarded ref. */
const useVideoStageSound = (
  ref: Ref<StageHandle> | undefined,
  { heroRef, allRef, cinemaRef, audibleRef, armUntilRef }: StageSoundRefs
) => {
  useImperativeHandle(ref, () => ({
    /* Autoplay policies grant audible playback to a page that has been
       interacted with, so what this has to achieve is a play that begins
       inside the gesture. It stays muted while doing it: an audible play here
       takes audio focus, and Chrome answers that by pausing whatever else is
       running — which, at this point, is the loading clip the visitor is
       watching. */
    armSound: () => {
      armUntilRef.current = performance.now() + 600;
      [heroRef.current, allRef.current].forEach((video) => {
        if (!video) return;
        video
          .play()
          .then(() => {
            /* Unless the cut has started in the meantime — this promise
               settles a moment after the click, and pausing then would land on
               top of the playback it was meant to enable, aborting it and
               reading back as a refusal to play the sound. */
            if (!cinemaRef.current) video.pause();
          })
          .catch(() => {});
      });
    },
    enableSound: () => {
      const video = audibleRef.current;
      if (video) video.muted = false;
    },
  }));
};

export default useVideoStageSound;
