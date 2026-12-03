import type { RefObject } from "react";

/** Hour, minute and second hands of the analog clock; each ref is rotated imperatively by the clock hook. */
const AnalogClockHands = ({
  size,
  ready,
  hourRef,
  minuteRef,
  secondRef,
}: {
  size: number;
  ready: boolean;
  hourRef: RefObject<HTMLDivElement | null>;
  minuteRef: RefObject<HTMLDivElement | null>;
  secondRef: RefObject<HTMLDivElement | null>;
}) => {
  return (
    <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: ready ? 1 : 0 }}>
      <div ref={hourRef} className="absolute top-1/2 left-1/2 h-0 w-0 will-change-transform">
        <div
          className="bg-ink absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full"
          style={{
            width: Math.max(3, size * 0.026),
            height: size * 0.25,
            boxShadow: "0 0 8px rgba(0,0,0,0.65)",
          }}
        />
      </div>

      <div ref={minuteRef} className="absolute top-1/2 left-1/2 h-0 w-0 will-change-transform">
        <div
          className="bg-ink absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full"
          style={{
            width: Math.max(2, size * 0.018),
            height: size * 0.37,
            boxShadow: "0 0 8px rgba(0,0,0,0.65)",
          }}
        />
      </div>

      <div ref={secondRef} className="absolute top-1/2 left-1/2 h-0 w-0 will-change-transform">
        <div
          className="bg-accent absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full"
          style={{
            width: Math.max(1, size * 0.009),
            height: size * 0.4,
            boxShadow: "0 0 10px var(--color-accent)",
          }}
        />
        {/* counterweight */}
        <div
          className="bg-accent absolute top-0 left-1/2 -translate-x-1/2 rounded-full"
          style={{ width: Math.max(2, size * 0.014), height: size * 0.1 }}
        />
      </div>
    </div>
  );
};

export default AnalogClockHands;
