"use client";

import Link from "next/link";
import { useRef } from "react";
import { SECTIONS } from "@/constants/avengers";
import useAvengersHudScroll from "@/hooks/useAvengersHudScroll";
import HudTransport from "./HudTransport";

/** Fixed readout that frames the footage: file rail, progress, timecode. */
const Hud = ({
  visible,
  cinema,
  soundBlocked,
  onToggleCinema,
  onEnableSound,
}: {
  visible: boolean;
  cinema: boolean;
  soundBlocked: boolean;
  onToggleCinema: () => void;
  onEnableSound: () => void;
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const { active, progress } = useAvengersHudScroll(rootRef, barRef);

  const current = SECTIONS[active];
  /* While a cut is playing the readout gets out of the way — bars in, chrome
     out — and only the transport stays up. */
  const chrome = cinema ? "opacity-0" : "opacity-100";

  return (
    <div
      ref={rootRef}
      aria-hidden={!visible}
      className="pointer-events-none fixed inset-0 z-40 transition-opacity duration-700"
      style={{ opacity: visible ? 1 : 0 }}>
      {/* letterbox */}
      <div
        className="absolute inset-x-0 top-0 bg-black transition-[height] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ height: cinema ? "5vh" : 0 }}
      />
      <div
        className="absolute inset-x-0 bottom-0 bg-black transition-[height] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ height: cinema ? "5vh" : 0 }}
      />

      {/* identity */}
      <div className={`av-hud-id absolute top-5 left-5 transition-opacity duration-500 sm:top-7 sm:left-8 ${chrome}`}>
        <Link
          href="/"
          className="group pointer-events-auto inline-flex items-center gap-2.5"
          title="Back to the main portfolio">
          <span className="av-blip block h-1.5 w-1.5 rotate-45 bg-(--gamma)" />
          <span className="av-mono text-[11px] tracking-[0.26em] text-(--paper) uppercase transition-colors group-hover:text-(--gamma)">
            Shojol Islam
          </span>
        </Link>
        <div className="av-mono mt-1.5 pl-4 text-[9px] tracking-[0.3em] text-(--paper-dim) uppercase">
          Frontend developer
        </div>
      </div>

      {/* current file */}
      <div
        className={`absolute top-5 right-5 text-right transition-opacity duration-500 sm:top-7 sm:right-8 ${chrome}`}>
        <div className="av-label">File {current.file}</div>
        <div className="av-mono mt-1 text-[11px] tracking-[0.2em] text-(--paper) uppercase">{current.label}</div>
      </div>

      {/* section rail */}
      <nav
        className={`pointer-events-auto absolute top-1/2 right-6 hidden -translate-y-1/2 flex-col items-end gap-3.5 transition-opacity duration-500 lg:flex ${chrome}`}>
        {SECTIONS.map((section, i) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="group flex items-center gap-3"
            aria-current={i === active ? "true" : undefined}>
            <span
              className="av-mono text-[9px] tracking-[0.22em] uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ color: "var(--gamma)" }}>
              {section.label}
            </span>
            <span
              className="block h-px transition-all duration-500"
              style={{
                width: i === active ? 30 : 14,
                backgroundColor: i === active ? "var(--gamma)" : "rgba(238,244,233,0.32)",
                boxShadow: i === active ? "0 0 10px rgba(163,255,60,0.7)" : "none",
              }}
            />
          </a>
        ))}
      </nav>

      {/* transport + progress */}
      <HudTransport
        visible={visible}
        cinema={cinema}
        soundBlocked={soundBlocked}
        progress={progress}
        barRef={barRef}
        onToggleCinema={onToggleCinema}
        onEnableSound={onEnableSound}
      />
    </div>
  );
};

export default Hud;
