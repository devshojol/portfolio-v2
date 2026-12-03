import type { ProjectDetail } from "@/data/projectDetails";

/** Title block of a case study: name, summary, who and when, outbound links and three short facts. */
const ProjectDetailHeader = ({ project }: { project: ProjectDetail }) => {
  return (
    <header>
      <h1 className="v2-display text-[clamp(2.75rem,8vw,6rem)] text-white">
        {project.name}
        <span className="text-(--v2-accent)">.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-snug text-white/75 md:mt-8 md:text-xl">{project.summary}</p>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <p className="text-sm text-white">
          {project.client}
          <span className="mx-3 text-white/25">/</span>
          <span className="text-white/55">{project.period}</span>
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {project.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-underline inline-flex items-center gap-2 pb-0.5 text-sm text-white">
                {link.label}
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className="text-(--v2-accent)">
                  <path d="M1 9 9 1M3 1h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/10 pt-6 sm:grid-cols-3 lg:max-w-3xl">
        {project.meta.map((item) => (
          <div key={item.label}>
            <dt className="v2-label text-white/40">{item.label}</dt>
            <dd className="mt-2 text-sm text-white">{item.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
};

export default ProjectDetailHeader;
