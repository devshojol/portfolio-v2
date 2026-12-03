import { type RefObject } from "react";
import { getLenis } from "@/components/SmoothScroll";
import { CLIPS } from "@/constants/avengers";

type CinemaCut = {
  heroVideo: HTMLVideoElement;
  allVideo: HTMLVideoElement;
  opening: HTMLElement;
  audibleRef: RefObject<HTMLVideoElement | null>;
  onCinemaEnd: () => void;
  onSoundBlocked: () => void;
};

/** Plays both clips with sound while writing the scroll position from their playhead; returns the teardown. */
export const runCinemaCut = ({ heroVideo, allVideo, opening, audibleRef, onCinemaEnd, onSoundBlocked }: CinemaCut) => {
  const lenis = getLenis();
  const viewport = window.innerHeight;
  /* Where the opening section hands over, and where the page runs out. */
  const handover = Math.max(1, opening.offsetTop + opening.offsetHeight - viewport);
  const bottom = Math.max(handover + 1, document.documentElement.scrollHeight - viewport);

  /* Lenis is left running and steered rather than stopped. Stopped, it goes
     on re-asserting its own position every frame, which pinned the page
     within a second whether the write went through `window.scrollTo` or
     through Lenis itself. `immediate` skips its easing — the cadence we want
     is the video's frame rate, not a second smoothing on top. */
  const scrollTo = (y: number) => {
    const clamped = Math.min(Math.max(y, 0), bottom);
    if (lenis) lenis.scrollTo(clamped, { immediate: true, force: true });
    else window.scrollTo(0, clamped);
  };

  let act: "hero" | "story" = "hero";
  let heroWasBlocked = false;
  let frame = 0;

  const follow = () => {
    if (act === "hero") {
      const span = heroVideo.duration || CLIPS.hero.duration;
      scrollTo((heroVideo.currentTime / span) * handover);
    } else {
      const span = allVideo.duration || CLIPS.all.duration;
      scrollTo(handover + (allVideo.currentTime / span) * (bottom - handover));
    }
    frame = requestAnimationFrame(follow);
  };

  const onHeroEnded = () => {
    act = "story";
    heroVideo.muted = true;
    allVideo.currentTime = 0;
    /* Carries over whatever the opening clip ended up with: silent if the
       sound was never granted, audible if it was. */
    allVideo.muted = heroWasBlocked;
    audibleRef.current = allVideo;
    allVideo.play().catch(() => {});
  };
  const onAllEnded = () => onCinemaEnd();

  /* Any real attempt to scroll hands control back rather than fighting the
     playhead for the page. */
  const onInput = () => onCinemaEnd();

  heroVideo.addEventListener("ended", onHeroEnded);
  allVideo.addEventListener("ended", onAllEnded);
  window.addEventListener("wheel", onInput, { passive: true });
  window.addEventListener("touchstart", onInput, { passive: true });

  scrollTo(0);
  heroVideo.currentTime = 0;
  allVideo.currentTime = 0;
  heroVideo.muted = false;
  audibleRef.current = heroVideo;
  /* If the browser refuses the sound — nobody touched the loading screen, or
     a policy we can't see — the cut still runs, just silent, and the
     transport offers to turn it on. */
  heroVideo.play().catch(() => {
    heroWasBlocked = true;
    heroVideo.muted = true;
    onSoundBlocked();
    heroVideo.play().catch(() => onCinemaEnd());
  });
  frame = requestAnimationFrame(follow);

  return () => {
    cancelAnimationFrame(frame);
    heroVideo.removeEventListener("ended", onHeroEnded);
    allVideo.removeEventListener("ended", onAllEnded);
    window.removeEventListener("wheel", onInput);
    window.removeEventListener("touchstart", onInput);
    heroVideo.pause();
    allVideo.pause();
    heroVideo.muted = true;
    allVideo.muted = true;
    audibleRef.current = null;
  };
};
