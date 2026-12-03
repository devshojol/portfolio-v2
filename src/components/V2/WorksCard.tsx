"use client";

import { motion, type MotionValue, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import { type Work } from "@/data/v2";
import { matches } from "@/utils/mediaQuery";
import Reveal from "./Reveal";

/** Where the front card pins, as a share of viewport height. */
export const PIN = 0.2;
/** Each card behind the front shrinks by this much… */
const SHRINK = 0.06;
/** …and rises by this much, so its top edge peeks above the one in front. */
const LIFT = 28;
/** Cards further back than this stop receding, or they'd vanish. */
const MAX_DEPTH = 3;
/** Tailwind's `lg`: from here up a case study opens as a modal. */
const WIDE = "(min-width: 1024px)";

/** One project card in the sticky stack; it shrinks and lifts slightly as later cards land on top of it. */
const WorksCard = ({
  work,
  index,
  dealt,
  onOpen,
}: {
  work: Work;
  index: number;
  dealt: MotionValue<number>;
  /** Opens the project's case study in the desktop modal. */
  onOpen: (slug: string) => void;
}) => {
  // A project with a case study links to its page; the rest go straight to the product.
  const href = work.detail ? `/projects/${work.detail}` : work.href;
  const external = href.startsWith("http");

  /** On a wide screen the case study opens over the page; smaller screens follow the link to its own page. */
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!work.detail || !matches(WIDE) || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    onOpen(work.detail);
  };

  // 0 while this card is the front one, then 1, 2, 3 as later cards land on it.
  const depth = useTransform(dealt, (d) => Math.min(MAX_DEPTH, Math.max(0, d - index)));
  const scale = useTransform(depth, (d) => 1 - d * SHRINK);
  const y = useTransform(depth, (d) => -d * LIFT);

  return (
    <Reveal y={40} style={{ top: `${PIN * 100}vh` }} className="sticky">
      <motion.div style={{ scale, y, transformOrigin: "top center" }}>
        <Link
          href={href}
          onClick={handleClick}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="group block bg-(--v2-paper) pb-6">
          <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-white/10 sm:h-80 md:h-110">
            {/* Backdrop: the same shot, blurred, so the card fills its frame
                whatever the artwork's own aspect is. Overscaled because a blur
                samples past its edges and would otherwise leave a halo. */}
            <Image
              src={work.image}
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              className="scale-100 object-cover blur-md"
            />
            <span className="absolute inset-0 bg-black/25" />

            {/* The real image, sharp and inset — and the only layer that moves
                on hover. */}
            <div className="absolute inset-0 flex items-center justify-center p-[7%]">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <Image
                  src={work.image}
                  alt={`${work.name} — ${work.category}`}
                  fill
                  sizes="(max-width: 768px) 86vw, 620px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-start justify-between">
            <div>
              <p className="text-sm text-white">
                <span className="v2-label mr-2 text-white/35">({String(index + 1).padStart(2, "0")})</span>
                {work.name}
                <span className="align-super text-[0.6em] text-(--v2-accent)">&reg;</span>
              </p>
              <p className="mt-1 text-xs text-white/45">{work.category}</p>
            </div>
            <p className="v2-label text-white/45">&copy; {work.year}</p>
          </div>
        </Link>
      </motion.div>
    </Reveal>
  );
};

export default WorksCard;
