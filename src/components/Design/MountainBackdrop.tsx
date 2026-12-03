"use client";

import { useEffect, useMemo, useRef } from "react";
import { MOUNTAIN_LAYERS, MOUNTAIN_VB_H, MOUNTAIN_VB_W } from "@/constants/mountainBackdrop";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import { buildLayer } from "@/utils/mountainRidges";

/** Fixed SVG background of layered noise-generated ridges that shift with the pointer for a parallax effect. */
const MountainBackdrop = () => {
  const reduced = usePrefersReducedMotion();
  const layerRefs = useRef<(SVGGElement | null)[]>([]);
  const glowRef = useRef<SVGCircleElement>(null);

  const layers = useMemo(() => MOUNTAIN_LAYERS.map((spec) => ({ spec, path: buildLayer(spec) })), []);

  useEffect(() => {
    if (reduced) return;

    const target = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    let frame = 0;

    const handleMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const loop = () => {
      eased.x += (target.x - eased.x) * 0.09;
      eased.y += (target.y - eased.y) * 0.09;

      layerRefs.current.forEach((g, i) => {
        if (!g) return;
        const shift = MOUNTAIN_LAYERS[i].shift;
        // Ranges slide against the pointer, nearest travelling furthest.
        g.setAttribute(
          "transform",
          `translate(${(-eased.x * shift).toFixed(2)} ${(-eased.y * shift * 0.32).toFixed(2)})`
        );
      });

      if (glowRef.current) {
        glowRef.current.setAttribute("cx", (((eased.x + 1) / 2) * MOUNTAIN_VB_W).toFixed(1));
        glowRef.current.setAttribute("cy", (((eased.y + 1) / 2) * MOUNTAIN_VB_H).toFixed(1));
      }

      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <svg
        className="h-full w-full"
        viewBox={`0 0 ${MOUNTAIN_VB_W} ${MOUNTAIN_VB_H}`}
        // "slice" would crop this very wide viewBox down to a fragment on
        // portrait screens; stretching instead keeps the whole silhouette in
        // frame at every aspect ratio, and on an abstract range the squash
        // just reads as steeper peaks.
        preserveAspectRatio="none">
        <defs>
          <linearGradient id="mb-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#04070d" />
            <stop offset="70%" stopColor="#070c16" />
            <stop offset="100%" stopColor="#0a1120" />
          </linearGradient>
          <radialGradient id="mb-glow">
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.13" />
            <stop offset="60%" stopColor="var(--color-accent)" stopOpacity="0.04" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mb-haze" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--color-accent)" stopOpacity="0.05" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width={MOUNTAIN_VB_W} height={MOUNTAIN_VB_H} fill="url(#mb-sky)" />

        {/* Soft accent glow that drifts with the pointer, lighting the sky
            behind the peaks. */}
        <circle ref={glowRef} cx={MOUNTAIN_VB_W / 2} cy={MOUNTAIN_VB_H * 0.35} r={620} fill="url(#mb-glow)" />

        {layers.map(({ spec, path }, i) => (
          <g
            key={spec.seed}
            ref={(el) => {
              layerRefs.current[i] = el;
            }}>
            <path d={path.fill} fill={spec.fill} />
            {spec.rim && (
              <path
                d={path.line}
                fill="none"
                stroke="var(--color-accent)"
                strokeOpacity="0.1"
                strokeWidth="1.5"
                // Keeps the ridge light a hairline instead of thickening with
                // the SVG's scale — which is extreme on small screens.
                vectorEffect="non-scaling-stroke"
              />
            )}
          </g>
        ))}

        {/* Faint band of haze sitting across the mid-slopes. */}
        <rect y={MOUNTAIN_VB_H * 0.63} width={MOUNTAIN_VB_W} height={120} fill="url(#mb-haze)" />
      </svg>
    </div>
  );
};

export default MountainBackdrop;
