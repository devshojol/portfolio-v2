"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

/** Demo of `gsap.fromTo()`: a box animating between explicit start and end states, with notes. */
const GsapFromTo = () => {
  useGSAP(() => {
    gsap.fromTo(
      "#red-box",
      {
        x: 0,
        rotation: 0,
        borderRadius: "0%",
      },
      {
        x: 250,
        rotation: 360,
        borderRadius: "100%",
        duration: 2,
        ease: "bounce.out",
        repeat: -1,
        yoyo: true,
      }
    );
  });

  return (
    <main>
      <h1 className="text-ink text-3xl font-bold">GsapFromTo</h1>

      <p className="text-ink-dim mt-5">
        The <code>gsap.fromTo()</code> method is used to animate elements from a new state to a new state.
      </p>

      <p className="text-ink-dim mt-5">
        The <code>gsap.fromTo()</code> method is similar to the <code>gsap.from()</code> and <code>gsap.to()</code>{" "}
        methods, but the difference is that the <code>gsap.fromTo()</code> method animates elements from a new state to
        a new state, while the <code>gsap.from()</code> method animates elements from a new state to their current
        state, and the <code>gsap.to()</code> method animates elements from their current state to a new state.
      </p>

      <p className="text-ink-dim mt-5">
        Read more about the{" "}
        <a
          className="text-accent"
          href="https://greensock.com/docs/v3/GSAP/gsap.fromTo()"
          target="_blank"
          rel="noreferrer noopener nofollow">
          gsap.fromTo()
        </a>{" "}
        method.
      </p>

      <div className="mt-20">
        <div id="red-box" className="h-20 w-20 rounded-lg bg-red-500" />
      </div>
    </main>
  );
};

export default GsapFromTo;
