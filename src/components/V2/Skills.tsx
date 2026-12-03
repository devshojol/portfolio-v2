"use client";

import { useRef, useState } from "react";
import { TRACK_VH } from "@/constants/skills";
import { skillClusters } from "@/data/v2";
import useArrived from "@/hooks/useArrived";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import useSkillsFit from "@/hooks/useSkillsFit";
import useSkillsLarge from "@/hooks/useSkillsLarge";
import useSkillsProgress from "@/hooks/useSkillsProgress";
import SectionRail from "./SectionRail";
import SkillsHub from "./SkillsHub";
import SkillsPanel from "./SkillsPanel";
import SkillsRoutes from "./SkillsRoutes";

/**
 * Skills as a branching map.
 *
 * On large screens the section pins and the scroll itself becomes the
 * timeline: the three routes draw out of the hub, then every chip fades up in
 * turn as you keep scrolling. Below `lg` there is no room to branch and
 * pinning a tall section on a phone is miserable, so it falls back to normal
 * flow with the same sequence played once on arrival.
 */
const Skills = ({ year }: { year: number }) => {
  const large = useSkillsLarge();
  const reduced = usePrefersReducedMotion();
  const pinned = large && !reduced;

  const trackRef = useRef<HTMLDivElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const arrival = useArrived(diagramRef, 120);

  const progress = useSkillsProgress(pinned, arrival, trackRef);

  /** The hovered chip, as `[clusterIndex, skill]`. */
  const [hover, setHover] = useState<[number, string] | null>(null);

  const { fitRef, fit } = useSkillsFit(pinned);

  // Chips are numbered across the whole board, not per cluster, so the stagger
  // runs as one sequence instead of restarting three times.
  const offsets = skillClusters.map((_, i) => skillClusters.slice(0, i).reduce((n, c) => n + c.items.length, 0));
  const total = skillClusters.reduce((n, c) => n + c.items.length, 0);

  return (
    <section id="v2-skills" className="relative z-10 bg-(--v2-paper)">
      <div ref={trackRef} className="relative" style={pinned ? { height: `${TRACK_VH}vh` } : undefined}>
        <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center" : "flex flex-col"}>
          <div className="v2-container relative py-16 lg:py-0">
            {/* Reserves exactly the scaled height, so the sticky screen still
                centres the diagram rather than centring its unscaled box. */}
            <div style={pinned && fit.height ? { height: fit.height } : undefined}>
              <div
                ref={fitRef}
                style={pinned ? { transform: `scale(${fit.scale})`, transformOrigin: "top center" } : undefined}>
                <SectionRail index="03" label="Skills" year={year} />

                <div ref={diagramRef} onPointerLeave={() => setHover(null)} className="relative mt-10 lg:mt-14">
                  <SkillsHub progress={progress} hover={hover} />

                  <SkillsRoutes progress={progress} active={hover?.[0] ?? null} enabled={large} hubRef={diagramRef} />

                  <div className="mt-12 grid gap-6 lg:mt-20 lg:grid-cols-3 lg:gap-8">
                    {skillClusters.map((cluster, i) => (
                      <SkillsPanel
                        key={cluster.id}
                        cluster={cluster}
                        clusterIndex={i}
                        baseIndex={offsets[i]}
                        total={total}
                        progress={progress}
                        hover={hover}
                        setHover={setHover}
                        // frontend left, backend right, tools centred below.
                        className={
                          i === 0
                            ? "lg:col-start-1 lg:row-start-1"
                            : i === 1
                              ? "lg:col-start-3 lg:row-start-1"
                              : "lg:col-start-2 lg:row-start-2"
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
