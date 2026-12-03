"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "@/components/Common/Reveal";
import SectionHeading from "@/components/Common/SectionHeading";
import { certifications, education, profile } from "@/data/portfolio";

const paragraph =
  "Hi, I'm Shojol Islam—a frontend developer at WebAppick and a first-year BBA student. I build modern web and mobile experiences with React, React Native, and TypeScript, backend by Node.js and MongoDB. What I'm good at is turning a design into a screen that feels right and doesn't break.";

/** About section: a paragraph whose words light up as it scrolls into view, beside education and certifications. */
const About = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.32"],
  });

  const words = paragraph.split(" ");

  return (
    <section id="about" className="relative scroll-mt-24 py-14 sm:py-20 md:py-24">
      <div className="container-x">
        <SectionHeading index="01" title="About" kicker={profile.location} />

        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          {/* scroll-lit paragraph */}
          <div ref={ref}>
            <p className="text-lg leading-[1.75] tracking-[-0.01em] sm:text-xl md:text-[1.4rem] md:leading-[1.7]">
              {words.map((word, i) => (
                <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1.6) / words.length]}>
                  {word}
                </Word>
              ))}
            </p>

            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-wrap gap-3">
                {[
                  { k: "Based in", v: "Dhaka, BD" },
                  { k: "Web", v: "React · Next.js" },
                  { k: "Mobile", v: "React Native · Expo" },
                  { k: "Behind it", v: "Node · Express · MongoDB" },
                ].map((item) => (
                  <div key={item.k} className="border-line bg-surface/50 rounded-xl border px-4 py-3 backdrop-blur-sm">
                    <div className="text-ink-faint font-mono text-[10px] tracking-[0.18em] uppercase">{item.k}</div>
                    <div className="text-ink mt-1 text-sm">{item.v}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* education + certifications */}
          <div className="space-y-10">
            <Reveal direction="left">
              <div>
                <h3 className="text-accent font-mono text-[11px] tracking-[0.24em] uppercase">Education</h3>
                <div className="mt-5 space-y-5">
                  {education.map((e) => (
                    <div key={e.title} className="border-line-strong border-l pl-4">
                      <div className="text-ink text-[15px] font-medium">{e.title}</div>
                      <div className="text-ink-dim mt-1 text-[13px]">{e.org}</div>
                      <div className="text-ink-faint mt-1 font-mono text-[11px]">{e.period}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.08}>
              <div>
                <h3 className="text-accent font-mono text-[11px] tracking-[0.24em] uppercase">Certifications</h3>
                <div className="mt-5 space-y-4">
                  {certifications.map((c) => (
                    <div key={c.title} className="group flex items-start gap-3">
                      <span className="border-accent/60 group-hover:bg-accent mt-1.75 h-1.5 w-1.5 shrink-0 rotate-45 border transition-colors duration-300" />
                      <div>
                        <div className="text-ink text-[14px]">{c.title}</div>
                        <div className="text-ink-faint text-[12px]">{c.org}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

/** One word of the scroll-lit paragraph; its opacity rises as scroll progress crosses its range. */
const Word = ({
  children,
  progress,
  range,
}: {
  children: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <span className="relative mr-[0.28em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
};
