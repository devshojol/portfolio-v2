import Image from "next/image";
import type { ProjectDetail as Detail } from "@/data/projectDetails";
import ProjectDetailGallery from "./ProjectDetailGallery";
import ProjectDetailHeader from "./ProjectDetailHeader";
import ProjectDetailInShort from "./ProjectDetailInShort";
import ProjectDetailNav from "./ProjectDetailNav";
import ProjectDetailReveal from "./ProjectDetailReveal";
import ProjectDetailStory from "./ProjectDetailStory";

/** A project's full case study. Shared by the desktop modal and the `/projects/[slug]` page. */
const ProjectDetail = ({ project, onSelect }: { project: Detail; onSelect?: (slug: string) => void }) => {
  return (
    <article className="space-y-12 md:space-y-20">
      <ProjectDetailReveal>
        <ProjectDetailHeader project={project} />
      </ProjectDetailReveal>
      <ProjectDetailReveal>
        <ProjectDetailInShort inShort={project.inShort} />
      </ProjectDetailReveal>

      <ProjectDetailReveal>
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          sizes="(max-width: 1024px) 100vw, 1200px"
          priority
          className="h-auto w-full rounded-2xl border border-white/10"
        />
      </ProjectDetailReveal>

      <ProjectDetailReveal>
        <ProjectDetailStory story={project.story} notes={project.notes} />
      </ProjectDetailReveal>
      <ProjectDetailReveal>
        <ProjectDetailGallery gallery={project.gallery} />
      </ProjectDetailReveal>

      <ProjectDetailReveal>
        <section className="grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-24">
          <div className="max-w-2xl">
            <h2 className="v2-label text-white/40">{project.closing.label}</h2>
            <p className="mt-4 text-lg leading-relaxed text-white">{project.closing.text}</p>
          </div>
          <div>
            <h2 className="v2-label text-white/40">Stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="v2-label border border-white/15 px-3 py-2 text-white/75">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </ProjectDetailReveal>

      <ProjectDetailReveal>
        <ProjectDetailNav slug={project.slug} onSelect={onSelect} />
      </ProjectDetailReveal>
    </article>
  );
};

export default ProjectDetail;
