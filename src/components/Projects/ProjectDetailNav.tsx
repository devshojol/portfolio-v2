"use client";

import Image from "next/image";
import Link from "next/link";
import { neighbours, type ProjectDetail } from "@/data/projectDetails";
import { cn } from "@/utils/cn";

/** Previous / next links at the foot of a case study; `onSelect` lets the modal swap projects without navigating. */
const ProjectDetailNav = ({ slug, onSelect }: { slug: string; onSelect?: (slug: string) => void }) => {
  const { previous, next } = neighbours(slug);

  const link = (project: ProjectDetail, label: string, isNext: boolean) => (
    <Link
      href={`/projects/${project.slug}`}
      onClick={(event) => {
        if (!onSelect) return;
        event.preventDefault();
        onSelect(project.slug);
      }}
      className={cn("group flex min-w-0 items-center gap-4", isNext && "flex-row-reverse text-right")}>
      <span className="relative h-12 w-20 shrink-0 overflow-hidden rounded-md border border-white/10">
        <Image src={project.cover.src} alt="" fill sizes="80px" className="object-cover" />
      </span>
      <span className="min-w-0">
        <span className="v2-label block text-white/40">{label}</span>
        <span className="mt-1 block truncate text-sm text-white transition-colors group-hover:text-(--v2-accent)">
          {project.name}
        </span>
      </span>
    </Link>
  );

  return (
    <nav aria-label="More projects" className="flex items-center justify-between gap-6 border-t border-white/10 pt-8">
      {link(previous, "Previous", false)}
      {link(next, "Next", true)}
    </nav>
  );
};

export default ProjectDetailNav;
