"use client";

import { useScroll } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import { createShot, evaluateShot, impactPulse, IMPACTS } from "./choreography";

/**
 * The camera rides its own track around the sword — orbiting, tilting the
 * horizon, and taking a kick on every impact. The radius never changes, so the
 * frame stays solvable: all of the apparent zoom is the sword's own scale.
 */
const CameraRig = () => {
  const data = useScroll();
  const { camera } = useThree();
  const reduced = usePrefersReducedMotion();

  const shot = useMemo(() => createShot(), []);
  const jolt = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    if (!data) return;

    evaluateShot(data.offset, shot);
    camera.position.copy(shot.position);
    camera.up.set(0, 1, 0);
    camera.lookAt(shot.target);
    camera.rotateZ(shot.roll);

    if (reduced) return;

    // One kick per impact, strongest on the slam, decaying with the scroll so
    // that scrubbing back through a hit shakes the frame again.
    let kick = 0;
    for (const impact of IMPACTS) {
      const weight = impact.kind === "slam" ? 1 : impact.kind === "thrust" ? 0.55 : 0.7;
      kick = Math.max(kick, impactPulse(data.offset, impact.t, 0.02) * weight);
    }
    if (kick <= 0) return;

    jolt.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
    camera.position.addScaledVector(jolt, kick * 0.14);
    camera.lookAt(shot.target);
    camera.rotateZ(shot.roll + (Math.random() - 0.5) * kick * 0.05);
  });

  return null;
};

export default CameraRig;
