"use client";

import { useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ProjectModal from "@/components/Projects/ProjectModal";
import { works } from "@/data/v2";
import { onJump } from "@/utils/jump";
import { onFrame } from "@/utils/scrollDriver";
import SectionRail from "./SectionRail";
import SwapButton from "./SwapButton";
import WorksCard, { PIN } from "./WorksCard";

/**
 * Works as a deck.
 *
 * Every card pins at the same height and the next one lands squarely on top;
 * what makes the stack readable is that a covered card *recedes* — it scales
 * down about its top edge and lifts, so its head shows above the card in
 * front. Flat sticky offsets (what this was) leave four identical slivers
 * instead of a deck with depth.
 */
const Works = ({ year }: { year: number }) => {
  const column = useRef<HTMLDivElement>(null);
  /** How many cards have been dealt, as a continuous value. */
  const dealt = useMotionValue(0);
  /** Slug of the case study open in the desktop modal, if any. */
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  useEffect(() => {
    return onFrame(() => {
      const col = column.current;
      const first = col?.firstElementChild as HTMLElement | null;
      if (!col || !first) return;
      // Cards sit back-to-back, so one card's height is one step of the deck.
      const step = first.offsetHeight;
      if (!step) return;
      const pin = window.innerHeight * PIN;
      const progress = (pin - col.getBoundingClientRect().top) / step;
      // Capped at the last index: past the end of the column the count would
      // keep climbing and start receding the front card too, dragging the whole
      // deck up off its pin.
      dealt.set(Math.min(works.length - 1, Math.max(0, progress)));
    });
  }, [dealt]);

  return (
    <section id="v2-works" className="relative z-10 bg-(--v2-paper) pb-32 md:pb-48">
      <div className="v2-container">
        <SectionRail index="02" label="Works" year={year} />

        <div className="mt-8 grid gap-10 pt-8 md:mt-0 md:grid-cols-[1fr_minmax(0,720px)_1fr] md:gap-8">
          <div className="md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center">
            <h2 className="v2-display text-[clamp(2.2rem,3.6vw,3.2rem)] text-white">
              Selected
              <br />
              Works<span className="text-(--v2-accent)">.</span>
            </h2>
          </div>

          <div ref={column} className="mx-auto flex w-full flex-col">
            {works.map((work, i) => (
              <WorksCard key={work.id} work={work} index={i} dealt={dealt} onOpen={setOpenSlug} />
            ))}
          </div>

          <div className="md:sticky md:top-0 md:flex md:h-screen md:items-center md:justify-end">
            <SwapButton href="#v2-contact" onClick={onJump("#v2-contact")}>
              Contact Now
            </SwapButton>
          </div>
        </div>
      </div>

      <ProjectModal slug={openSlug} onClose={() => setOpenSlug(null)} onSelect={setOpenSlug} />
    </section>
  );
};

export default Works;
