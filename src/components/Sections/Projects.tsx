"use client";

import Reveal from "@/components/Common/Reveal";
import SectionHeading from "@/components/Common/SectionHeading";
import TiltCard from "@/components/Common/TiltCard";
import { projects } from "@/data/portfolio";
import ProjectsCard from "./ProjectsCard";

/** Projects section: one tilting card per app with its description, highlights, stack and a phone mock. */
const Projects = () => {
  return (
    <section id="projects" className="relative scroll-mt-24 py-14 sm:py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_85%_10%,#12294822,transparent_70%)]" />
      <div className="container-x">
        <SectionHeading index="03" title="Projects" kicker="Two apps I helped build. Both are out there now." />

        <div className="space-y-8">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <TiltCard intensity={4} glow={p.accent} className="rounded-2xl">
                <ProjectsCard project={p} index={i} />
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <a
            href="https://github.com/devshojol"
            target="_blank"
            rel="noreferrer"
            className="group border-line-strong hover:border-accent/50 mt-8 flex items-center justify-between rounded-2xl border border-dashed px-6 py-7 transition-colors duration-400 sm:px-9">
            <div>
              <div className="text-ink text-lg font-medium">More on GitHub</div>
              <div className="text-ink-dim mt-1 text-[13px]">
                Side projects, half-finished ideas, and things I broke while learning.
              </div>
            </div>
            <span className="border-line-strong text-ink-dim group-hover:border-accent/60 group-hover:text-accent grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-300">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden>
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
