import type { ProjectDetail } from "@/data/projectDetails";

/** The written part of a case study: the story in the wide column, three side notes in the narrow one. */
const ProjectDetailStory = ({ story, notes }: Pick<ProjectDetail, "story" | "notes">) => {
  return (
    <section className="grid gap-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-24">
      <div className="max-w-2xl space-y-5 text-base leading-relaxed text-white/65">
        {story.map((paragraph, i) => (
          <p key={paragraph} className={i === 0 ? "text-lg leading-relaxed text-white" : undefined}>
            {paragraph}
          </p>
        ))}
      </div>
      <dl className="space-y-7">
        {notes.map((note) => (
          <div key={note.label} className="border-t border-white/10 pt-5">
            <dt className="v2-label flex items-center gap-2 text-white/40">
              <span className="h-1.5 w-1.5 rounded-full bg-(--v2-accent)" />
              {note.label}
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-white/75">{note.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default ProjectDetailStory;
