"use client";

import { useEffect, useRef } from "react";
import { MESH_GRADIENT_BLOBS } from "@/constants/meshGradient";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

/** Fixed background of blurred colour blobs that drift and shift with the pointer, plus one light that follows it. */
const MeshGradient = () => {
  const reduced = usePrefersReducedMotion();
  const parallaxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;

    const target = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    // Start the cursor blob off-centre so it eases in rather than snapping
    // from the middle on first move.
    const cursor = { x: 0.5, y: 0.4 };
    const cursorTarget = { x: 0.5, y: 0.4 };
    let frame = 0;

    const handleMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
      cursorTarget.x = e.clientX / window.innerWidth;
      cursorTarget.y = e.clientY / window.innerHeight;
    };

    const loop = () => {
      eased.x += (target.x - eased.x) * 0.1;
      eased.y += (target.y - eased.y) * 0.1;
      cursor.x += (cursorTarget.x - cursor.x) * 0.13;
      cursor.y += (cursorTarget.y - cursor.y) * 0.13;

      // Parallax lives on a wrapper so it never fights the CSS drift
      // animation, which owns the inner element's transform.
      parallaxRefs.current.forEach((el, i) => {
        if (!el) return;
        const p = MESH_GRADIENT_BLOBS[i].parallax;
        el.style.transform = `translate3d(${(-eased.x * p).toFixed(1)}px, ${(-eased.y * p * 0.85).toFixed(1)}px, 0)`;
      });

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(calc(${(cursor.x * 100).toFixed(2)}vw - 50%), calc(${(cursor.y * 100).toFixed(2)}vh - 50%), 0)`;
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
    <div className="bg-void pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      {MESH_GRADIENT_BLOBS.map((blob, i) => (
        <div
          key={`${blob.color}-${i}`}
          ref={(el) => {
            parallaxRefs.current[i] = el;
          }}
          className="absolute will-change-transform"
          style={{ top: blob.top, left: blob.left }}>
          <div
            className={`rounded-full mix-blend-screen blur-[130px] motion-reduce:animate-none ${blob.drift}`}
            style={{
              width: `${blob.size}vmax`,
              height: `${blob.size}vmax`,
              background: `radial-gradient(circle, ${blob.color} 0%, ${blob.color}00 70%)`,
              opacity: blob.opacity,
            }}
          />
        </div>
      ))}

      {/* Light that follows the pointer. */}
      <div
        ref={cursorRef}
        className="absolute top-0 left-0 h-[34vmax] w-[34vmax] rounded-full mix-blend-screen blur-[120px] will-change-transform"
        style={{
          background: "radial-gradient(circle, #046480 0%, #0891b200 70%)",
          opacity: 0.45,
          transform: "translate3d(calc(50vw - 50%), calc(40vh - 50%), 0)",
        }}
      />

      {/* Sink the edges back toward the void so the blobs never wash out the
          UI sitting on top. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,#04070d99_80%,#04070d_100%)]" />
      <div className="from-void/80 absolute inset-x-0 top-0 h-40 bg-linear-to-b to-transparent" />
    </div>
  );
};

export default MeshGradient;
