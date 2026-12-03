"use client";

import { useScroll } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { impactPulse, IMPACTS } from "./choreography";
import { getStreakTexture } from "./textures";

/** How far in front of the lens the cut marks hang. */
const MARK_DEPTH = 3.4;

const CUTS = IMPACTS.filter((impact) => impact.kind === "cut");

/**
 * The three cuts leave their marks in the air.
 *
 * Each mark is a streak held at a fixed angle in front of the lens, so it
 * reads as the path the edge just took rather than an object in the scene, and
 * the three of them cross into an X with a bar through it. Opacity comes
 * straight from the scroll offset — scrub back up and the marks unmake
 * themselves in the same order they were drawn.
 */
const SlashMarks = () => {
  const data = useScroll();
  const { camera } = useThree();
  const texture = useMemo(() => getStreakTexture(), []);
  const marks = useRef<(THREE.Mesh | null)[]>([]);
  const forward = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    if (!data) return;

    camera.getWorldDirection(forward);

    CUTS.forEach((cut, i) => {
      const mesh = marks.current[i];
      if (!mesh) return;

      const pulse = impactPulse(data.offset, cut.t);
      mesh.visible = pulse > 0.01;
      if (!mesh.visible) return;

      mesh.position.copy(camera.position).addScaledVector(forward, MARK_DEPTH);
      mesh.quaternion.copy(camera.quaternion);
      mesh.rotateZ(THREE.MathUtils.degToRad(cut.angle));
      // Stretching slightly as it dies sells the light spreading outwards.
      mesh.scale.setScalar(1 + (1 - pulse) * 0.12);
      (mesh.material as THREE.MeshBasicMaterial).opacity = pulse * 0.5;
    });
  });

  return (
    <>
      {CUTS.map((cut, i) => (
        <mesh
          key={cut.t}
          ref={(mesh) => {
            marks.current[i] = mesh;
          }}
          visible={false}
          renderOrder={5}>
          <planeGeometry args={[2.9, 0.22]} />
          <meshBasicMaterial
            map={texture}
            color="#dcefff"
            transparent
            depthWrite={false}
            depthTest={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </mesh>
      ))}
    </>
  );
};

export default SlashMarks;
