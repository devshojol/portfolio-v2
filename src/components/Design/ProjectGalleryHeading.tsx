"use client";

import ProjectReveal from "./ProjectReveal";
import { type Project } from "./projectTypes";

/** Small “Gallery” label above a project's card strip. */
const ProjectGalleryHeading = ({ project }: { project: Project }) => {
  return (
    <ProjectReveal className="mb-5 px-5 sm:px-8 md:px-12">
      <p className="text-ink-faint font-mono text-[11px] tracking-[0.2em] uppercase">Gallery</p>
      <p className="text-ink-dim mt-1 text-sm">Inside {project.name} — scroll to pan</p>
    </ProjectReveal>
  );
};

export default ProjectGalleryHeading;
