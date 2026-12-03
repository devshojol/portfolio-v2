import { projects } from "@/data/portfolio";

/** One project card in the Avengers deployments deck; cards share a grid cell and only the active one takes clicks. */
const AvProjectCard = ({ p, i, isActive }: { p: (typeof projects)[number]; i: number; isActive: boolean }) => {
  return (
    <article data-card={i} style={{ gridArea: "1 / 1" }} className={isActive ? "" : "pointer-events-none"}>
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span className="av-mono text-[11px] tracking-[0.24em] text-(--gamma)">0{i + 1}</span>
          <span className="h-px w-10 bg-(--gamma)/40" />
          <span className="av-mono text-[11px] tracking-[0.2em] text-(--paper-dim)">{p.year} · Shipped</span>
        </div>

        <h3 className="av-title mt-4 text-[clamp(1.9rem,5vw,3.2rem)] text-(--paper)">{p.name}</h3>
        <p className="av-mono mt-2 text-[11px] tracking-[0.2em] text-(--gamma-soft) uppercase">{p.subtitle}</p>

        <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-(--paper)/85">{p.blurb}</p>

        <ul className="mt-5 space-y-2">
          {p.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3 text-[13.5px] text-(--paper-dim)">
              <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rotate-45 bg-(--gamma)/80" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((t) => (
            <span key={t} className="av-chip">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {p.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="av-mono group inline-flex items-center gap-2 border border-(--gamma)/40 px-4 py-2 text-[11px] tracking-[0.2em] text-(--paper) uppercase transition-all duration-300 hover:border-(--gamma) hover:bg-(--gamma)/12 hover:text-(--gamma-soft)">
              {l.label}
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">↗</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
};

export default AvProjectCard;
