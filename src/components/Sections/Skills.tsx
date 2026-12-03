"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Common/Reveal";
import SectionHeading from "@/components/Common/SectionHeading";
import { skillGroups } from "@/data/portfolio";

/** Skills section: a grid of skill groups, each listing its tools as tags. */
const Skills = () => {
  return (
    <section id="skills" className="relative scroll-mt-24 py-14 sm:py-20 md:py-24">
      <div className="container-x">
        <SectionHeading index="04" title="Skills & tools" kicker="What I actually reach for, most days." />

        <div className="border-line bg-line/70 grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.06} className="bg-night">
              <div className="group hover:bg-surface/40 relative h-full overflow-hidden p-7 transition-colors duration-500 sm:p-9">
                <div className="bg-accent/10 pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                <div className="flex items-baseline gap-3">
                  <span className="text-accent font-mono text-[11px]">0{gi + 1}</span>
                  <h3 className="text-ink text-lg font-medium tracking-tight">{group.title}</h3>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item, i) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.45, delay: i * 0.035, ease: [0.16, 1, 0.3, 1] }}
                      whileHover={{ y: -2 }}
                      className="border-line bg-surface/60 text-ink-dim hover:border-accent/45 hover:text-accent-soft cursor-default rounded-lg border px-3 py-1.5 text-[13px] transition-colors duration-300">
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
