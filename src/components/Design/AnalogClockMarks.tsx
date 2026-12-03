import { ANALOG_CLOCK_NUMERALS, ANALOG_CLOCK_TICKS } from "@/constants/analogClock";
import { cn } from "@/utils/cn";

/** The sixty minute ticks and the four numerals printed on the analog clock's dial. */
const AnalogClockMarks = ({ size }: { size: number }) => {
  return (
    <>
      {/* ticks */}
      {ANALOG_CLOCK_TICKS.map((i) => {
        const isHour = i % 5 === 0;
        const isTwelve = i === 0;
        return (
          <div
            key={i}
            className="absolute bottom-1/2 left-1/2 h-1/2 origin-bottom"
            style={{ transform: `translateX(-50%) rotate(${i * 6}deg)` }}>
            <div
              className={cn("rounded-full", isTwelve ? "bg-accent" : isHour ? "bg-ink-faint" : "bg-line-strong")}
              style={{
                width: isHour ? Math.max(2, size * (isTwelve ? 0.016 : 0.012)) : 1,
                height: size * (isHour ? 0.052 : 0.028),
                marginTop: size * 0.042,
                boxShadow: isTwelve ? `0 0 ${size * 0.05}px var(--color-accent)` : undefined,
              }}
            />
          </div>
        );
      })}

      {/* numerals */}
      {ANALOG_CLOCK_NUMERALS.map(({ n, style }) => (
        <span
          key={n}
          className="text-ink-faint absolute font-mono tabular-nums"
          style={{ ...style, fontSize: Math.max(9, size * 0.07) }}>
          {n}
        </span>
      ))}
    </>
  );
};

export default AnalogClockMarks;
