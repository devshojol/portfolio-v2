"use client";

import type { MotionValue } from "framer-motion";
import { type RefObject, useCallback, useLayoutEffect, useState } from "react";
import SkillsRoutePath from "./SkillsRoutePath";

/* ── Connector routes ──────────────────────────────────── */

type Route = { d: string; id: string };

/**
 * One stroked path per branch, measured off the real boxes rather than laid
 * out in percentages — that way each arrow lands on its panel at any width,
 * and hovering a cluster can light its own route and nothing else.
 */
const SkillsRoutes = ({
  progress,
  active,
  enabled,
  hubRef,
}: {
  progress: MotionValue<number>;
  active: number | null;
  enabled: boolean;
  hubRef: RefObject<HTMLDivElement | null>;
}) => {
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [routes, setRoutes] = useState<Route[]>([]);

  const measure = useCallback(() => {
    const root = hubRef.current;
    if (!root) return;
    const hub = root.querySelector("[data-hub]");
    const panels = [...root.querySelectorAll("[data-panel]")];
    if (!hub || panels.length < 3) return;

    const base = root.getBoundingClientRect();
    const rel = (r: DOMRect) => ({ x: r.left - base.left, y: r.top - base.top });

    const h = hub.getBoundingClientRect();
    const from = { x: rel(h).x + h.width / 2, y: rel(h).y + h.height };

    const tops = panels.map((p) => {
      const r = p.getBoundingClientRect();
      return { x: rel(r).x + r.width / 2, y: rel(r).y };
    });

    // The crossbar sits partway down the gap between hub and the side panels.
    const rail = from.y + (Math.min(tops[0].y, tops[1].y) - from.y) * 0.45;
    // Arrowhead, drawn as part of the same stroke so it inherits the colour.
    const head = (x: number, y: number) => ` M ${x - 7} ${y - 10} L ${x} ${y} L ${x + 7} ${y - 10}`;

    setBox({ w: base.width, h: base.height });
    setRoutes([
      {
        id: "frontend",
        d: `M ${from.x} ${from.y} L ${from.x} ${rail} L ${tops[0].x} ${rail} L ${tops[0].x} ${tops[0].y}${head(tops[0].x, tops[0].y)}`,
      },
      {
        id: "backend",
        d: `M ${from.x} ${from.y} L ${from.x} ${rail} L ${tops[1].x} ${rail} L ${tops[1].x} ${tops[1].y}${head(tops[1].x, tops[1].y)}`,
      },
      {
        id: "tools",
        d: `M ${from.x} ${from.y} L ${tops[2].x} ${tops[2].y}${head(tops[2].x, tops[2].y)}`,
      },
    ]);
  }, [hubRef]);

  useLayoutEffect(() => {
    // Below `lg` the diagram isn't rendered at all, so there is nothing to
    // measure and no state to clear — the early return below handles it.
    if (!enabled) return;
    measure();
    const root = hubRef.current;
    if (!root) return;
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    // Web fonts land after first paint and change the boxes under us.
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, [enabled, measure, hubRef]);

  if (!enabled || routes.length === 0) return null;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      viewBox={`0 0 ${box.w} ${box.h}`}
      fill="none">
      {routes.map((route, i) => (
        <SkillsRoutePath key={route.id} d={route.d} progress={progress} active={active === i} order={i} />
      ))}
    </svg>
  );
};

export default SkillsRoutes;
