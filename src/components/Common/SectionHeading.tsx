"use client";

import Reveal from "./Reveal";

/** Section header: index number with a rule, the title and an optional kicker, each revealed in turn. */
const SectionHeading = ({ index, title, kicker }: { index: string; title: string; kicker?: string }) => {
  return (
    <div className="mb-12 md:mb-16">
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="text-accent font-mono text-xs tracking-[0.28em]">{index}</span>
          <span className="from-accent/70 h-px max-w-24 flex-1 bg-linear-to-r to-transparent" />
        </div>
      </Reveal>

      <Reveal delay={0.06}>
        <h2 className="text-ink mt-4 text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem]">{title}</h2>
      </Reveal>

      {kicker ? (
        <Reveal delay={0.12}>
          <p className="text-ink-dim mt-3 max-w-2xl text-[15px] leading-relaxed">{kicker}</p>
        </Reveal>
      ) : null}
    </div>
  );
};

export default SectionHeading;
