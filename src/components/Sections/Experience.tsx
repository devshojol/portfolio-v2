"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "@/components/Common/Reveal";
import SectionHeading from "@/components/Common/SectionHeading";
import { experience } from "@/data/portfolio";

/** Experience section: a timeline whose rail fills in as the section scrolls past. */
const Experience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.6"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="work" className="relative scroll-mt-24 py-14 sm:py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_15%_0%,#0e2a4422,transparent_70%)]" />
      <div className="container-x">
        <SectionHeading
          index="02"
          title="Experience"
          kicker="Where I've been shipping, and what I actually did there."
        />

        <div ref={ref} className="relative pl-8 sm:pl-12">
          {/* rail */}
          <div className="bg-line absolute top-2 left-0.75 h-full w-px" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="from-accent via-sky absolute top-2 left-0.75 h-full w-px origin-top bg-linear-to-b to-transparent"
          />

          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.08} className="relative pb-4">
              <span className="absolute top-2 -left-8 sm:-left-12">
                <span className="relative flex h-2.25 w-2.25 -translate-x-0.5">
                  {job.current && (
                    <span className="animate-pulse-ring bg-accent absolute inline-flex h-full w-full rounded-full" />
                  )}
                  <span className="border-accent bg-night relative inline-flex h-2.25 w-2.25 rounded-full border" />
                </span>
              </span>

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-ink text-xl font-semibold tracking-tight sm:text-2xl">
                  {job.role} <span className="text-accent">· {job.company}</span>
                </h3>
                <span className="text-ink-faint font-mono text-[12px]">{job.period}</span>
              </div>
              <div className="text-ink-dim mt-1 text-[13px]">{job.location}</div>

              <ul className="mt-6 max-w-3xl space-y-3.5">
                {job.points.map((p) => (
                  <li key={p} className="text-ink-dim flex gap-3 text-[15px] leading-relaxed">
                    <span className="bg-line-strong mt-2.25 h-px w-4 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {job.stack.map((t) => (
                  <span
                    key={t}
                    className="border-line bg-surface/60 text-ink-dim rounded-md border px-2.5 py-1 font-mono text-[11px]">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
