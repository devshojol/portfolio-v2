"use client";

import { type ReactNode } from "react";
import PhoneMock from "@/components/Common/PhoneMock";
import { cn } from "@/utils/cn";
import { type Project } from "./projectTypes";

const CARD =
  "relative flex h-[20rem] w-[15rem] shrink-0 flex-col overflow-hidden rounded-2xl border p-5 sm:h-[24rem] sm:w-[18rem] md:w-[21rem]";

/** Builds a project's gallery cards: the phone mock, one card per highlight, then the tech stack. */
export const galleryCards = (project: Project) => {
  const cards: { key: string; node: ReactNode }[] = [
    {
      key: "device",
      node: (
        <article
          className={cn(CARD, "border-line-strong bg-surface/60 items-center justify-center")}
          style={{ boxShadow: `inset 0 0 80px -40px ${project.accent}` }}>
          <div className="scale-[0.7] sm:scale-[0.82]">
            <PhoneMock variant={project.id as "gonit" | "chintu"} />
          </div>
        </article>
      ),
    },
  ];

  project.highlights.forEach((highlight, i) => {
    cards.push({
      key: highlight,
      node: (
        <article className={cn(CARD, "border-line bg-surface/40 justify-end")}>
          <div
            className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full opacity-30 blur-3xl"
            style={{ background: project.accent }}
          />
          <span className="relative font-mono text-5xl font-semibold sm:text-6xl" style={{ color: project.accent }}>
            0{i + 1}
          </span>
          <p className="text-ink relative mt-3 text-lg leading-snug font-medium sm:text-xl">{highlight}</p>
        </article>
      ),
    });
  });

  cards.push({
    key: "stack",
    node: (
      <article className={cn(CARD, "border-line bg-void/50 justify-center")}>
        <p className="text-ink-faint font-mono text-[11px] tracking-[0.2em] uppercase">Built with</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border-line bg-surface/60 text-ink-dim rounded-md border px-2.5 py-1 font-mono text-[11px]">
              {tech}
            </span>
          ))}
        </div>
      </article>
    ),
  });

  return cards;
};
