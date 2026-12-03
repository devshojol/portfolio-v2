"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { profile } from "@/data/portfolio";
import useCanRenderScene from "@/hooks/useCanRenderScene";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import HeroActions from "./HeroActions";
import HeroBackdrop from "./HeroBackdrop";
import HeroHeadline from "./HeroHeadline";
import HeroStats from "./HeroStats";

const Scene = dynamic(() => import("@/components/Three/Scene"), {
  ssr: false,
  // Same painted backdrop while the chunk loads, so there is no flash of a
  // different placeholder before the canvas takes over.
  loading: () => <HeroBackdrop />,
});

/** Opening section: headline, buttons, socials and stats over the 3D scene, or a static backdrop where it can't run. */
const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const canRenderScene = useCanRenderScene();
  const reduced = usePrefersReducedMotion();
  const showScene = canRenderScene && !reduced;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-svh overflow-hidden">
      {/* 3D layer — only on large pointer-driven screens; see useCanRenderScene */}
      <motion.div className="absolute inset-0">{showScene ? <Scene /> : <HeroBackdrop />}</motion.div>

      {/* readability + depth overlays */}
      <div className="grid-lines mask-fade-b pointer-events-none absolute inset-0 opacity-[0.45]" />
      {/* desktop: dark scrim on the left so the copy always sits on a clean field */}
      <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(95deg,#04070d_0%,#04070df2_30%,#04070dad_50%,#04070d33_68%,transparent_82%)] lg:block" />
      {/* mobile / tablet: soft vignette instead */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_62%_26%,#04070d8c_0%,#04070de6_42%,#060a12f5_78%,#060a12_100%)] lg:hidden" />
      <div className="from-night via-night/70 pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-linear-to-t to-transparent" />

      {/* content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-x relative z-10 flex min-h-svh flex-col justify-center pt-28 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="border-line-strong bg-surface/60 mb-7 inline-flex w-fit items-center gap-2.5 rounded-full border px-3.5 py-1.5 backdrop-blur-md">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="text-ink-dim font-mono text-[11px] tracking-[0.14em] uppercase">{profile.availability}</span>
        </motion.div>

        <HeroHeadline />

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="text-ink-dim mt-7 max-w-xl text-[15px] leading-relaxed sm:text-base">
          I&apos;m <span className="text-ink">Shojol</span> — a frontend developer. I turn ideas into polished,
          responsive experiences that <span className="text-accent-soft">look right, feel right, and work</span>{" "}
          reliably across web and mobile.
        </motion.p>

        <HeroActions />

        {/* stat strip */}
        <HeroStats />
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        style={{ opacity: contentOpacity }}
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="text-ink-faint font-mono text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <span className="bg-line-strong relative h-9 w-px overflow-hidden">
          <motion.span
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="bg-accent absolute inset-x-0 h-4"
          />
        </span>
      </motion.div>
    </section>
  );
};

export default Hero;
