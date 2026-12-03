import { marqueeWords } from "@/data/portfolio";

/** Endlessly scrolling strip of keywords; the row is duplicated so the loop has no seam. */
const Marquee = () => {
  const row = [...marqueeWords, ...marqueeWords];

  return (
    <div className="border-line bg-void/60 relative border-y py-4">
      <div className="mask-fade-x flex overflow-hidden">
        <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
          {row.map((word, i) => (
            <span key={word + i} className="flex shrink-0 items-center gap-10">
              <span className="text-ink hover:text-accent font-mono text-[13px] tracking-[0.2em] uppercase transition-colors duration-300">
                {word}
              </span>
              <span className="bg-accent/50 h-1 w-1 shrink-0 rotate-45" />
            </span>
          ))}
        </div>
        <div aria-hidden className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
          {row.map((word, i) => (
            <span key={`b-${word}-${i}`} className="flex shrink-0 items-center gap-10">
              <span className="text-ink-faint font-mono text-[13px] tracking-[0.2em] uppercase">{word}</span>
              <span className="bg-accent/50 h-1 w-1 shrink-0 rotate-45" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
