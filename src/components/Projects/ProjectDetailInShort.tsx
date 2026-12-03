import type { ProjectDetail } from "@/data/projectDetails";

/** The headline card of a case study: one sentence about the product beside two of its figures. */
const ProjectDetailInShort = ({ inShort }: { inShort: ProjectDetail["inShort"] }) => {
  return (
    <section className="grid gap-10 rounded-2xl border border-white/10 bg-white/[0.035] p-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:gap-16 md:p-10">
      <div>
        <h2 className="v2-label text-white/40">In short</h2>
        <p className="mt-4 text-xl leading-snug font-medium text-white md:text-2xl">{inShort.statement}</p>
      </div>
      <dl className="flex gap-10 md:flex-col md:gap-7 md:pt-7">
        {inShort.stats.map((stat) => (
          <div key={stat.label} className="flex-1 md:flex-none">
            <dt className="sr-only">{stat.label}</dt>
            <dd className="v2-display text-5xl text-(--v2-accent) md:text-6xl">{stat.value}</dd>
            <dd aria-hidden="true" className="mt-3 text-sm leading-snug text-white/55">
              {stat.label}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default ProjectDetailInShort;
