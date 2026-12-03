"use client";

import type { DragControls } from "motion/react";
import { LuFolder, LuMaximize, LuMinimize, LuMinus, LuX } from "react-icons/lu";

type TrafficLight = {
  label: string;
  /** macOS keeps these three hues even in dark mode — they *are* the affordance. */
  color: string;
  icon: React.ReactNode;
  onClick: () => void;
};

/** Title bar of the folder window: the three traffic lights, the folder name, and the drag / double-click handle. */
const FolderWindowTitleBar = ({
  full,
  name,
  onClose,
  onToggleFull,
  dragControls,
}: {
  full: boolean;
  name: string;
  onClose: () => void;
  onToggleFull: () => void;
  dragControls: DragControls;
}) => {
  const lights: TrafficLight[] = [
    { label: "Close", color: "#ff5f57", icon: <LuX />, onClick: onClose },
    // Minimising drops the window back into the folder it came from, which is
    // the same layout morph as closing — so it runs the same handler.
    { label: "Minimise", color: "#febc2e", icon: <LuMinus />, onClick: onClose },
    {
      label: full ? "Exit full screen" : "Full screen",
      color: "#28c840",
      icon: full ? <LuMinimize /> : <LuMaximize />,
      onClick: onToggleFull,
    },
  ];

  return (
    <div
      className="border-line-strong bg-elevated/70 relative flex h-11 shrink-0 items-center border-b px-3"
      onDoubleClick={onToggleFull}
      onPointerDown={(e) => {
        // A full-screen window has nowhere to go, and pressing a traffic
        // light should stay a press rather than arming a drag.
        if (full) return;
        if ((e.target as HTMLElement).closest("button")) return;
        dragControls.start(e);
      }}>
      <div className="group/lights flex items-center gap-2">
        {lights.map((light) => (
          <button
            key={light.label}
            type="button"
            onClick={light.onClick}
            aria-label={light.label}
            title={light.label}
            className="grid h-3 w-3 place-items-center rounded-full text-[8px] text-black/55"
            style={{ backgroundColor: light.color }}>
            {/* Glyphs only on hover, exactly like the real thing. */}
            <span className="opacity-0 transition-opacity group-hover/lights:opacity-100">{light.icon}</span>
          </button>
        ))}
      </div>

      <div className="text-ink-dim pointer-events-none absolute inset-x-0 flex items-center justify-center gap-2 text-[13px] font-medium">
        <LuFolder className="text-accent" />
        {name}
      </div>
    </div>
  );
};

export default FolderWindowTitleBar;
