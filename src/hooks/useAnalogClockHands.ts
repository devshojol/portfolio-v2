"use client";

import { useEffect, useRef, useState } from "react";

const pad = (n: number) => n.toString().padStart(2, "0");

/** Drives the analog clock: refs for the three hands and the digital readout, kept on local time, plus a ready flag. */
const useAnalogClockHands = (smooth: boolean) => {
  const hour = useRef<HTMLDivElement>(null);
  const minute = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const digital = useRef<HTMLTimeElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Undefined locale/timeZone => whatever the visitor's device is set to.
    const format = new Intl.DateTimeFormat(undefined, {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
    });

    const tick = () => {
      const now = new Date();
      const s = now.getSeconds() + (smooth ? now.getMilliseconds() / 1000 : 0);
      const m = now.getMinutes() + s / 60;
      const h = (now.getHours() % 12) + m / 60;

      if (hour.current) hour.current.style.transform = `rotate(${h * 30}deg)`;
      if (minute.current) minute.current.style.transform = `rotate(${m * 6}deg)`;
      if (second.current) second.current.style.transform = `rotate(${s * 6}deg)`;
      if (digital.current) {
        digital.current.dateTime = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
        digital.current.textContent = format.format(now);
      }
    };

    tick();
    setReady(true);

    if (!smooth) {
      const id = window.setInterval(tick, 1000);
      return () => window.clearInterval(id);
    }

    let frame = requestAnimationFrame(function loop() {
      tick();
      frame = requestAnimationFrame(loop);
    });
    return () => cancelAnimationFrame(frame);
  }, [smooth]);

  return { hour, minute, second, digital, ready };
};

export default useAnalogClockHands;
