"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { createRng } from "@/utils/rng";

/** Slow motes, so the blade moves through something rather than through a void. */
const Motes = () => {
  const points = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const rand = createRng(911);
    const count = 200;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 10;
      positions[i * 3 + 1] = (rand() - 0.5) * 6;
      positions[i * 3 + 2] = (rand() - 0.5) * 5 - 0.5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame(({ clock }) => {
    const mesh = points.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    mesh.rotation.y = t * 0.018;
    mesh.position.y = Math.sin(t * 0.11) * 0.16;
  });

  return (
    <points ref={points} geometry={geometry} renderOrder={1}>
      <pointsMaterial
        size={0.026}
        sizeAttenuation
        color="#9ec8ff"
        transparent
        opacity={0.45}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
};

export default Motes;
