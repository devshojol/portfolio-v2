'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion, useDragControls, useMotionValue } from 'framer-motion';
import { usePrefersReducedMotion } from '@/lib/media';

/**
 * Radial accent picker, pinned to the corner.
 *
 * The swatches fan out from the button along a quarter arc that always opens
 * towards the middle of the viewport, so nothing is ever clipped by an edge
 * the way a full ring would be.
 *
 * The button can be grabbed and dropped anywhere on screen; where it was left
 * is remembered alongside the accent.
 *
 * Picking writes `--v2-accent-pick` on the root element. `.v2` reads it as the
 * source for `--v2-accent`, so one variable repaints the hero field, the
 * contact panel, every rule of the skills diagram and all the small accents
 * at once.
 */

const STORAGE_KEY = 'v2-accent';

/** All light enough to keep the black display type legible on a full-bleed field. */
export const ACCENTS = [
  { name: 'Lime', value: '#a7c957' },
  { name: 'Citron', value: '#eeea22' },
  { name: 'Spring', value: '#22ee39' },
  { name: 'Cyan', value: '#22d3ee' },
  { name: 'Amber', value: '#ffb703' },
  { name: 'Orchid', value: '#c77dff' },
] as const;

/**
 * The saved pick, read through `useSyncExternalStore` rather than an effect:
 * the server snapshot is the primary, so the first client render matches the
 * HTML and React swaps in the stored value straight after hydration.
 */
let listeners: Array<() => void> = [];

function subscribe(onChange: () => void) {
  listeners.push(onChange);
  // Keeps other tabs in step.
  window.addEventListener('storage', onChange);
  return () => {
    listeners = listeners.filter((l) => l !== onChange);
    window.removeEventListener('storage', onChange);
  };
}

function readStored(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && ACCENTS.some((a) => a.value === saved) ? saved : ACCENTS[0].value;
  } catch {
    return ACCENTS[0].value;
  }
}

const serverSnapshot = () => ACCENTS[0].value;

const POSITION_KEY = 'v2-accent-position';
/** Gap kept between the button and the viewport edge. */
const EDGE = 8;

const RADIUS = 150;
const STEP = 18;

/** Which way the arc opens: -1 is left / up, 1 is right / down. */
type Fan = { h: -1 | 1; v: -1 | 1 };

/** The arc starts straight along the vertical and sweeps to the horizontal. */
function seat(i: number, fan: Fan) {
  const rad = (i * STEP * Math.PI) / 180;
  return { x: fan.h * Math.sin(rad) * RADIUS, y: fan.v * Math.cos(rad) * RADIUS };
}

export default function ThemeFab() {
  const [open, setOpen] = useState(false);
  const accent = useSyncExternalStore(subscribe, readStored, serverSnapshot);
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const bounds = useRef<HTMLDivElement>(null);
  const [fan, setFan] = useState<Fan>({ h: -1, v: -1 });
  const [grabbing, setGrabbing] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const controls = useDragControls();
  /** Set while a drag is in flight, so the release isn't read as a click. */
  const dragged = useRef(false);

  /** Open the arc away from whichever edges the button sits nearest. */
  const aim = useCallback(() => {
    const box = root.current?.getBoundingClientRect();
    if (!box) return;
    setFan({
      h: box.left + box.width / 2 > window.innerWidth / 2 ? -1 : 1,
      v: box.top + box.height / 2 > window.innerHeight / 2 ? -1 : 1,
    });
  }, []);

  /** Nudge the button back inside the viewport if it has ended up outside. */
  const keepInView = useCallback(() => {
    const box = root.current?.getBoundingClientRect();
    if (!box) return;
    if (box.left < EDGE) x.set(x.get() + EDGE - box.left);
    else if (box.right > window.innerWidth - EDGE)
      x.set(x.get() + window.innerWidth - EDGE - box.right);
    if (box.top < EDGE) y.set(y.get() + EDGE - box.top);
    else if (box.bottom > window.innerHeight - EDGE)
      y.set(y.get() + window.innerHeight - EDGE - box.bottom);
  }, [x, y]);

  /**
   * The corner anchor sits lower while the hero is on screen (hero-moods.css),
   * which would make a dropped button jump as the page scrolls. Marking it as
   * moved pins the anchor; the offset absorbs the difference so the button
   * doesn't shift under the pointer.
   */
  const pin = useCallback(() => {
    const el = root.current;
    if (!el || el.dataset.moved) return;
    const before = el.getBoundingClientRect().top;
    el.dataset.moved = 'true';
    y.set(y.get() + before - el.getBoundingClientRect().top);
  }, [y]);

  // Put the button back where it was last dropped, and keep it on screen
  // when the window changes size.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(POSITION_KEY) ?? 'null');
      if (Number.isFinite(saved?.x) && Number.isFinite(saved?.y)) {
        if (root.current) root.current.dataset.moved = 'true';
        x.set(saved.x);
        y.set(saved.y);
      }
    } catch {
      // Nothing saved, or storage is unavailable — stay in the corner.
    }
    keepInView();
    window.addEventListener('resize', keepInView);
    return () => window.removeEventListener('resize', keepInView);
  }, [x, y, keepInView]);

  const apply = useCallback((value: string) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Private mode — the pick just won't survive a reload.
    }
    listeners.forEach((l) => l());
  }, []);

  // Push the chosen accent at the document. Syncing an external system is
  // what an effect is for, and it runs for the restored value too.
  useEffect(() => {
    document.documentElement.style.setProperty('--v2-accent-pick', accent);
  }, [accent]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  return (
    <>
      <div ref={bounds} aria-hidden="true" className="pointer-events-none fixed inset-2 z-50" />
      <motion.div
        ref={root}
        drag
        dragListener={false}
        dragControls={controls}
        dragConstraints={bounds}
        dragElastic={0}
        dragMomentum={false}
        onDragStart={() => {
          dragged.current = true;
          setGrabbing(true);
          setOpen(false);
        }}
        onDragEnd={() => {
          setGrabbing(false);
          // The click that follows the release lands before this timer does.
          setTimeout(() => {
            dragged.current = false;
            pin();
            keepInView();
            try {
              localStorage.setItem(POSITION_KEY, JSON.stringify({ x: x.get(), y: y.get() }));
            } catch {
              // Private mode — the position just won't survive a reload.
            }
          }, 0);
        }}
        style={{ x, y }}
        className="v2-theme-picker fixed right-5 bottom-16 z-50 md:right-8"
      >
        <AnimatePresence>
          {open &&
            ACCENTS.map((swatch, i) => {
              const { x, y } = seat(i, fan);
              const active = swatch.value === accent;
              return (
                <motion.button
                  key={swatch.value}
                  type="button"
                  onClick={() => apply(swatch.value)}
                  aria-label={`${swatch.name} accent`}
                  aria-pressed={active}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{ x, y, scale: 1, opacity: 1 }}
                  exit={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  transition={
                    reduced
                      ? { duration: 0.12, delay: 0 }
                      : {
                          type: 'spring',
                          stiffness: 460,
                          damping: 26,
                          mass: 0.7,
                          delay: i * 0.035,
                        }
                  }
                  whileHover={reduced ? undefined : { scale: 1.16 }}
                  whileTap={reduced ? undefined : { scale: 0.94 }}
                  style={{ backgroundColor: swatch.value }}
                  className={`absolute right-2 bottom-2 h-10 w-10 cursor-pointer rounded-full shadow-lg shadow-black/40 transition-[box-shadow] focus-visible:outline-hidden ${
                    active ? 'ring-2 ring-white ring-offset-2 ring-offset-black' : ''
                  }`}
                />
              );
            })}
        </AnimatePresence>

        <motion.button
          type="button"
          onPointerDown={(e) => {
            dragged.current = false;
            controls.start(e);
          }}
          onClick={() => {
            if (dragged.current) return;
            if (!open) aim();
            setOpen((v) => !v);
          }}
          aria-label={open ? 'Close accent picker' : 'Change accent colour'}
          aria-expanded={open}
          whileHover={reduced ? undefined : { scale: 1.06 }}
          whileTap={reduced ? undefined : { scale: 0.94 }}
          className={`relative flex h-14 w-14 touch-none items-center ${grabbing ? 'cursor-grabbing' : 'cursor-grab'} justify-center rounded-full bg-white text-black shadow-xl ring-1 shadow-black/50 ring-black/15 focus-visible:outline-hidden`}
        >
          <motion.span
            animate={{ rotate: open ? 90 : 0 }}
            transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 22 }}
            className="flex items-center justify-center"
          >
            {open ? (
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path
                  d="M4 4l10 10M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                {/* Three dabs on a palette — reads as "colour" at 20px. */}
                <path
                  d="M10 2.5a7.5 7.5 0 100 15c1 0 1.6-.7 1.6-1.5 0-.5-.2-.8-.5-1.1-.3-.3-.5-.7-.5-1.1 0-.8.7-1.5 1.5-1.5h1.3A4.6 4.6 0 0018 7.7C18 4.8 14.4 2.5 10 2.5z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle cx="6.6" cy="8.2" r="1.05" fill="currentColor" />
                <circle cx="10" cy="6.1" r="1.05" fill="currentColor" />
                <circle cx="13.4" cy="8.2" r="1.05" fill="currentColor" />
              </svg>
            )}
          </motion.span>
        </motion.button>
      </motion.div>
    </>
  );
}
