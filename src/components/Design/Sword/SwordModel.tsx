"use client";

import { useGLTF } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";

const MODEL_URL = "/sword.glb";

/**
 * Lifts the model so the *hand* sits at the origin. The GLB runs the blade
 * down +Z with the pommel at -1 and the tip at +1, so a quarter turn about X
 * stands it up and this offset drops the middle of the grip onto the pivot.
 */
const GRIP_TO_ORIGIN = 0.75;

/** The sword GLB, cloned with polished-steel materials and offset so the grip sits at the rig's origin. */
const SwordModel = () => {
  const { scene } = useGLTF(MODEL_URL);

  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      const source = mesh.material as THREE.MeshStandardMaterial;
      if (!(source instanceof THREE.MeshStandardMaterial)) return;

      // Cloned so the tuning below cannot leak into another scene sharing this GLB.
      const material = source.clone();
      // Polished steel: the GLB ships fairly rough, which reads as grey plastic
      // once there is an HDRI to reflect.
      material.roughness = Math.min(source.roughness * 0.5, 0.38);
      material.metalness = 1;
      material.envMapIntensity = 2.1;
      mesh.material = material;
    });
    return clone;
  }, [scene]);

  return (
    <group position={[0, GRIP_TO_ORIGIN, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <primitive object={model} />
    </group>
  );
};

export default SwordModel;

useGLTF.preload(MODEL_URL);
