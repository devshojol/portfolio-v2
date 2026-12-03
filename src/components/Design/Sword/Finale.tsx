"use client";

import { useScroll } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { BLADE_TIP, createSwordPose, evaluateSword, fitToViewport, SLAM_T } from "./choreography";
import { createSparkBurst, SPARKS } from "./sparks";
import { getGlowTexture } from "./textures";

/** Seconds the finale takes to play out. */
const FINALE_SECONDS = 1.5;

/**
 * The landing: a shockwave ring, a flash, and a shower of sparks off the tip.
 *
 * This one beat is driven by the clock rather than the scroll, because the
 * slam is the last thing in the sequence — there is no scroll left for it to
 * play out over. Crossing the slam latches the start; scrolling back above it
 * arms the whole thing again.
 */
const Finale = () => {
  const data = useScroll();
  const { viewport, camera } = useThree();

  const glow = useMemo(() => getGlowTexture(), []);
  const ring = useRef<THREE.Mesh>(null);
  const flash = useRef<THREE.Sprite>(null);
  const sparks = useRef<THREE.Points>(null);

  const started = useRef(-1);
  const impact = useMemo(() => new THREE.Vector3(), []);

  /** Where the tip lands, in unscaled units. */
  const landing = useMemo(() => {
    const pose = evaluateSword(SLAM_T, createSwordPose());
    return pose.direction
      .clone()
      .multiplyScalar(BLADE_TIP * pose.scale)
      .add(pose.position);
  }, []);

  const { geometry, directions } = useMemo(() => createSparkBurst(), []);

  useFrame(({ clock }) => {
    if (!data) return;

    const fit = fitToViewport(viewport.width, viewport.height);
    const landed = data.offset >= SLAM_T - 0.002;

    if (landed && started.current < 0) started.current = clock.elapsedTime;
    if (!landed) started.current = -1;

    const age = started.current < 0 ? -1 : (clock.elapsedTime - started.current) / FINALE_SECONDS;
    const alive = age >= 0 && age <= 1;

    impact.copy(landing).multiplyScalar(fit);

    if (ring.current) {
      ring.current.visible = alive;
      if (alive) {
        // Fast out of the gate, then coasting — the way a real shock front goes.
        const spread = 1 - Math.pow(1 - age, 3);
        ring.current.position.copy(impact);
        ring.current.quaternion.copy(camera.quaternion);
        ring.current.scale.setScalar((0.15 + spread * 2.6) * fit);
        (ring.current.material as THREE.MeshBasicMaterial).opacity = Math.pow(1 - age, 1.8) * 0.85;
      }
    }

    if (flash.current) {
      const punch = alive ? Math.pow(1 - Math.min(age * 3.4, 1), 2) : 0;
      flash.current.visible = punch > 0.01;
      flash.current.position.copy(impact);
      flash.current.scale.setScalar((0.4 + punch * 1.5) * fit);
      (flash.current.material as THREE.SpriteMaterial).opacity = punch * 0.9;
    }

    if (sparks.current) {
      sparks.current.visible = alive;
      if (alive) {
        const seconds = age * FINALE_SECONDS;
        const attribute = sparks.current.geometry.getAttribute("position");
        const array = attribute.array as Float32Array;

        for (let i = 0; i < SPARKS; i++) {
          const dir = directions[i];
          // Ballistic, and scaled with everything else so the shower keeps its
          // proportions in any window.
          array[i * 3] = impact.x + dir.x * seconds * fit;
          array[i * 3 + 1] = impact.y + (dir.y * seconds - 2.4 * seconds * seconds) * fit;
          array[i * 3 + 2] = impact.z + dir.z * seconds * fit;
        }

        attribute.needsUpdate = true;
        (sparks.current.material as THREE.PointsMaterial).opacity = Math.pow(1 - age, 1.4);
        (sparks.current.material as THREE.PointsMaterial).size = (0.07 - age * 0.035) * fit;
      }
    }
  });

  return (
    <>
      <mesh ref={ring} visible={false} renderOrder={4}>
        <ringGeometry args={[0.87, 1, 72]} />
        <meshBasicMaterial
          color="#cbeaff"
          transparent
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      <sprite ref={flash} visible={false} renderOrder={4}>
        <spriteMaterial
          map={glow}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>

      <points ref={sparks} geometry={geometry} visible={false} renderOrder={4}>
        <pointsMaterial
          color="#ffd9a0"
          transparent
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
    </>
  );
};

export default Finale;
