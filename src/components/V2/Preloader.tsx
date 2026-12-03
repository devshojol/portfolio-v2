"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_MOODS_SRC } from "./HeroMood";
import "./preloader.css";

/** Set once the full loader has played in this browser tab. */
const SEEN_KEY = "v2-preloader-seen";
/** Give up waiting and show the page anyway after this long. */
const MAX_WAIT_MS = 8000;
/** Leaving is normally over in about two seconds; never hold the page longer. */
const MAX_LEAVE_MS = 5000;

// Survives client-side navigation, so coming back to the homepage from another
// route does not replay it; a reload starts the module, and the curtain, afresh.
let played = false;

/** True if this browser tab has already played the preloader; false when sessionStorage is unavailable. */
const seenBefore = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) !== null;
  } catch {
    return false;
  }
};

/**
 * Full-screen curtain over the homepage while it loads. It is in the
 * server-rendered HTML, so it covers the page from the first paint.
 *
 * The first load in a browser tab always plays the full loader: the word, the
 * bar, then the curtains. After that, how much plays depends on how long
 * loading really takes. The word and the bar hold back for a moment (`--grace`
 * in preloader.css). If everything is ready within that moment, because the
 * assets came from the cache, they never appear and the curtains simply part.
 * If it is not, as on a hard reload, the full loader plays again.
 */
const Preloader = () => {
  const [state, setState] = useState<"loading" | "done" | "gone">(played ? "gone" : "loading");
  const [mode, setMode] = useState<"full" | "short">("full");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state !== "loading") return;
    const el = root.current;
    if (!el) return;
    let cancelled = false;

    const pageLoaded = new Promise<void>((done) => {
      if (document.readyState === "complete") done();
      else window.addEventListener("load", () => done(), { once: true });
    });
    // Warms the cache for the hero figure, which fetches the same file.
    const figure = fetch(HERO_MOODS_SRC)
      .then((response) => response.arrayBuffer())
      .catch(() => undefined);
    const assets = Promise.all([pageLoaded, document.fonts.ready, figure]);
    const tooLong = new Promise((done) => window.setTimeout(done, MAX_WAIT_MS));

    const leave = async () => {
      await Promise.race([assets, tooLong]);
      if (cancelled) return;
      // The intro began with the first paint, before this script ran, so ask
      // the animations where they are rather than timing from here.
      const intro = el.getAnimations({ subtree: true });
      const begun = intro.some((animation) => animation.playState === "finished");
      const visible = intro.some((animation) => {
        const delay = animation.effect?.getComputedTiming().delay ?? 0;
        return Number(animation.currentTime ?? 0) > delay;
      });
      if (intro.length > 0 && !begun && !visible && seenBefore()) {
        // Loaded before anything showed: skip the word and the bar.
        setMode("short");
      } else {
        // Already on screen: let it play out, then leave.
        await Promise.race([Promise.allSettled(intro.map((animation) => animation.finished)), tooLong]);
        if (cancelled) return;
      }
      setState("done");
    };
    leave();
    return () => {
      cancelled = true;
    };
  }, [state]);

  useEffect(() => {
    if (state !== "done") return;
    const el = root.current;
    if (!el) return;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      played = true;
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        // Private mode: the full loader simply plays again next time.
      }
      setState("gone");
    };
    // Leave when the curtains and the hero's arrival have actually finished,
    // not after a fixed time: on a busy page a timer would cut them off.
    const leaving = [
      ...el.getAnimations({ subtree: true }),
      ...document
        .getAnimations()
        .filter((animation) => (animation.effect as KeyframeEffect | null)?.target?.matches(".v2-enter")),
    ];
    Promise.allSettled(leaving.map((animation) => animation.finished)).then(finish);
    const tooLong = window.setTimeout(finish, MAX_LEAVE_MS);
    return () => {
      finished = true;
      window.clearTimeout(tooLong);
    };
  }, [state, mode]);

  if (state === "gone") return null;

  return (
    <div
      ref={root}
      className="v2-preloader"
      data-state={state}
      data-mode={mode}
      data-lenis-prevent
      role="status"
      aria-label="Loading">
      {/* Without scripts nothing would ever lift it or bring the hero in. */}
      <noscript>
        <style>{".v2-preloader{display:none}.v2-enter{transform:none!important;opacity:1!important}"}</style>
      </noscript>
      <span className="v2-preloader-curtain" data-side="left" data-layer="veil" />
      <span className="v2-preloader-curtain" data-side="right" data-layer="veil" />
      <span className="v2-preloader-curtain" data-side="left" data-layer="solid" />
      <span className="v2-preloader-curtain" data-side="right" data-layer="solid" />
      <div className="v2-preloader-content" aria-hidden="true">
        <div className="v2-preloader-title">
          <span className="v2-preloader-text">Welcome</span>
        </div>
        <div className="v2-preloader-track">
          <span className="v2-preloader-fill" data-fill="first" />
          <span className="v2-preloader-fill" data-fill="wait" />
          <span className="v2-preloader-fill" data-fill="last" />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
