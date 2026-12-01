'use client';

import { useEffect, useRef, useState } from 'react';
import { HERO_MOODS_SRC } from './HeroMood';
import './preloader.css';

/** Give up waiting and show the page anyway after this long. */
const MAX_WAIT_MS = 8000;
/** How long the leaving animation in preloader.css takes, veil included. */
const LEAVE_MS = 1900;
const LEAVE_REDUCED_MS = 350;

// Survives client-side navigation, so coming back to the homepage from another
// route does not replay it; a reload starts the module, and the curtain, afresh.
let played = false;

/**
 * Full-screen curtain shown while the homepage loads: a word, a bar that
 * fills, then the curtains part. It is in the server-rendered HTML, so it
 * covers the page from the first paint; this component only waits for the
 * page's assets and then tells the CSS to leave.
 */
export default function Preloader() {
  const [state, setState] = useState<'loading' | 'done' | 'gone'>(played ? 'gone' : 'loading');
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state !== 'loading') return;
    const el = root.current;
    if (!el) return;
    let cancelled = false;

    const pageLoaded = new Promise<void>((done) => {
      if (document.readyState === 'complete') done();
      else window.addEventListener('load', () => done(), { once: true });
    });
    // Warms the cache for the hero figure, which fetches the same file.
    const figure = fetch(HERO_MOODS_SRC)
      .then((response) => response.arrayBuffer())
      .catch(() => undefined);
    // The intro started with the first paint, before this script ran; waiting
    // on the animations themselves keeps it from being cut short.
    const intro = Promise.allSettled(
      el.getAnimations({ subtree: true }).map((animation) => animation.finished)
    );
    const ready = Promise.all([pageLoaded, document.fonts.ready, figure, intro]);
    const tooLong = new Promise((done) => window.setTimeout(done, MAX_WAIT_MS));

    Promise.race([ready, tooLong]).then(() => {
      if (!cancelled) setState('done');
    });
    return () => {
      cancelled = true;
    };
  }, [state]);

  useEffect(() => {
    if (state !== 'done') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const leave = window.setTimeout(
      () => {
        played = true;
        setState('gone');
      },
      reduced ? LEAVE_REDUCED_MS : LEAVE_MS
    );
    return () => window.clearTimeout(leave);
  }, [state]);

  if (state === 'gone') return null;

  return (
    <div
      ref={root}
      className="v2-preloader"
      data-state={state}
      data-lenis-prevent
      role="status"
      aria-label="Loading"
    >
      {/* Without scripts nothing would ever lift it. */}
      <noscript>
        <style>{'.v2-preloader{display:none}'}</style>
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
}
