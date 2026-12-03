"use client";

import { motion } from "framer-motion";

/** Two fixed lines so the headline never breaks awkwardly. */
const headline = [
  { words: ["I", "build", "interfaces"], accent: false },
  { words: ["that", "feel", "right."], accent: true },
];

/** Hero headline whose words rise into place one after another. */
const HeroHeadline = () => {
  return (
    <h1 className="max-w-4xl text-[clamp(2.1rem,6.1vw,4.5rem)] leading-[1.06] font-semibold tracking-[-0.03em]">
      {headline.map((line, li) => (
        <span key={li} className="block">
          {line.words.map((word, wi) => (
            <span key={word + wi} className="mr-[0.26em] inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                initial={{ y: "108%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.9,
                  delay: 0.28 + (li * 4 + wi) * 0.075,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block ${line.accent ? "text-accent-soft" : "text-ink"}`}>
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
};

export default HeroHeadline;
