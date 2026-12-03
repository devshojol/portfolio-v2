"use client";

import ProjectHorizontalGallery from "./ProjectHorizontalGallery";
import ProjectReveal from "./ProjectReveal";
import ProjectScrollImageReveal from "./ProjectScrollImageReveal";
import { type Project } from "./projectTypes";

/** One product's chapter: title block, description, horizontal gallery and store links. */
const ProjectChapter = ({ project, index }: { project: Project; index: number }) => {
  return (
    <>
      {/* ── Name + subtitle ─────────────────────────────────────────── */}
      <header className="relative overflow-hidden px-5 pt-16 sm:px-8 sm:pt-24 md:px-12">
        <div
          className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[36rem] max-w-full -translate-x-1/2 opacity-25 blur-3xl"
          style={{ background: `radial-gradient(circle, ${project.accent}, transparent 70%)` }}
        />

        <ProjectReveal>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase" style={{ color: project.accent }}>
              0{index + 1}
            </span>
            <span className="bg-line-strong h-px w-10" />
            <span className="text-ink-faint font-mono text-[11px]">{project.year}</span>
          </div>
        </ProjectReveal>

        <ProjectReveal delay={0.08}>
          <h2 className="text-ink mt-4 text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
            {project.name}
          </h2>
        </ProjectReveal>

        <ProjectReveal delay={0.16}>
          <p className="text-ink-dim mt-2 text-base sm:text-xl md:text-2xl">{project.subtitle}</p>
        </ProjectReveal>
      </header>

      {/* ── Description ─────────────────────────────────────────────── */}
      <section className="relative px-5 py-12 sm:px-8 sm:py-16 md:px-12">
        <ProjectScrollImageReveal variant="text">
          <p className="text-ink-dim max-w-2xl text-lg leading-relaxed sm:text-xl md:text-2xl">{project.blurb}</p>
        </ProjectScrollImageReveal>
      </section>

      {/* ── Gallery ─────────────────────────────────────────────────── */}
      <ProjectHorizontalGallery project={project} />

      {/* ── Links ───────────────────────────────────────────────────── */}
      <section className="relative px-5 py-14 sm:px-8 sm:py-20 md:px-12">
        <ProjectReveal>
          <p className="text-ink-faint font-mono text-[11px] tracking-[0.2em] uppercase">Get the app</p>
        </ProjectReveal>

        <div className="mt-4 flex flex-wrap gap-3">
          {project.links.map((link, i) => (
            <ProjectReveal key={link.label} delay={0.08 * (i + 1)}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group border-line-strong text-ink hover:border-accent/60 hover:text-accent-soft inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5">
                {link.label}
                <svg
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden>
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </ProjectReveal>
          ))}
        </div>
      </section>

      <div className="via-line-strong mx-5 h-px bg-gradient-to-r from-transparent to-transparent sm:mx-8 md:mx-12" />
    </>
  );
};

export default ProjectChapter;
