import PhoneMock from "@/components/Common/PhoneMock";
import { projects } from "@/data/portfolio";

type ProjectsCardProps = {
  project: (typeof projects)[number];
  index: number;
};

/** One project card: description, highlights, stack, links and a phone mock. */
const ProjectsCard = ({ project: p, index: i }: ProjectsCardProps) => {
  return (
    <article className="border-line from-surface/70 to-night/60 hover:border-line-strong relative overflow-hidden rounded-2xl border bg-linear-to-b p-6 backdrop-blur-sm transition-colors duration-500 sm:p-9">
      {/* corner accent */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-25 blur-3xl"
        style={{ background: p.accent }}
      />

      <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase" style={{ color: p.accent }}>
              0{i + 1}
            </span>
            <span className="bg-line-strong h-px w-8" />
            <span className="text-ink-faint font-mono text-[11px]">{p.year}</span>
          </div>

          <h3 className="text-ink mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{p.name}</h3>
          <p className="text-ink-dim mt-1.5 text-[15px]">{p.subtitle}</p>

          <p className="text-ink-dim mt-5 max-w-xl text-[15px] leading-relaxed">{p.blurb}</p>

          <ul className="mt-6 space-y-2.5">
            {p.highlights.map((h) => (
              <li key={h} className="text-ink-dim flex items-start gap-2.5 text-[14px]">
                <svg
                  className="mt-1.25 shrink-0"
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={p.accent}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-2">
            {p.stack.map((t) => (
              <span
                key={t}
                className="border-line bg-void/50 text-ink-dim rounded-md border px-2.5 py-1 font-mono text-[11px]">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {p.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group border-line-strong text-ink hover:border-accent/60 hover:text-accent-soft inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300 hover:-translate-y-0.5">
                {l.label}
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
            ))}
          </div>
        </div>

        <PhoneMock variant={p.id as "gonit" | "chintu"} />
      </div>
    </article>
  );
};

export default ProjectsCard;
