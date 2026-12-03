import { profile, stats } from "@/data/portfolio";

/** Lower half of the Avengers hero panel — summary, stats and links — revealed by the hero's scroll timeline. */
const AvHeroMore = () => {
  return (
    <div data-hero-more className="mt-6 max-w-3xl space-y-5 sm:mt-8 sm:space-y-6">
      <p className="hidden max-w-xl text-[15px] leading-relaxed text-(--paper)/85 sm:block sm:text-base">
        {profile.summary}
      </p>

      <div className="grid max-w-xl grid-cols-2 gap-px bg-(--gamma)/15 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-[#04070a]/70 px-4 py-3.5 backdrop-blur-[2px]">
            <div className="av-mono text-2xl font-semibold text-(--gamma)">
              {s.value}
              {s.suffix}
            </div>
            <div className="av-mono mt-1 text-[9px] leading-tight tracking-[0.2em] text-(--paper-dim) uppercase">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href="#comms"
          className="av-mono border border-(--gamma)/70 bg-(--gamma)/12 px-5 py-2.5 text-[11px] tracking-[0.24em] text-(--gamma-soft) uppercase transition-all duration-300 hover:bg-(--gamma) hover:text-[#04070a]">
          Open comms
        </a>
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="av-mono border border-white/20 px-5 py-2.5 text-[11px] tracking-[0.24em] text-(--paper) uppercase transition-all duration-300 hover:border-(--gamma)/60 hover:text-(--gamma-soft)">
          Résumé
        </a>
        <span className="av-mono flex items-center gap-2 text-[10px] tracking-[0.2em] text-(--paper-dim) uppercase">
          <span className="av-blip block h-1.5 w-1.5 rounded-full bg-(--gamma)" />
          {profile.availability}
        </span>
      </div>
    </div>
  );
};

export default AvHeroMore;
