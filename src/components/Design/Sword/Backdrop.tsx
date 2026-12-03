"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { getGlowTexture } from "./textures";

/** A dim pool of light well behind the blade, to keep the frame from going flat. */
const Backdrop = () => {
  const texture = useMemo(() => getGlowTexture(), []);
  return (
    <mesh position={[0, -0.2, -6]} renderOrder={0}>
      <planeGeometry args={[20, 13]} />
      <meshBasicMaterial
        map={texture}
        color="#1d4f7a"
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
};

export default Backdrop;
