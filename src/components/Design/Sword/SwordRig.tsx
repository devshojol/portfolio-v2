"use client";

import { useScroll } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import BladeTrail, { type BladeTrailHandle } from "./BladeTrail";
import { BLADE_TIP, createSwordPose, evaluateSword, fitToViewport, TRAIL_INNER } from "./choreography";
import SwordModel from "./SwordModel";
import { getGlowTexture } from "./textures";

/** Tip speed (world units/second) a swing has to beat before it leaves a trail. */
const TRAIL_THRESHOLD = 2.4;
const TRAIL_RANGE = 14;
/**
 * How far the tip may travel in one frame, as a share of the blade's length,
 * before the ribbon is treated as a flick rather than a swing. A cut moves the
 * tip a fraction of the blade per frame; a thrown scrollbar moves it further
 * than the sword is long, and stretching a lit ribbon across that gap paints a
 * sheet of light over the frame instead of a smear.
 */
const MAX_STEP_SHARE = 0.35;

/**
 * Poses the sword from the scroll offset each frame, and drives the blade trail and edge flare from how fast the tip
 * is actually moving.
 */
const SwordRig = ({ onProgress }: { onProgress?: (offset: number) => void }) => {
  const data = useScroll();
  const { viewport } = useThree();

  const rig = useRef<THREE.Group>(null);
  const trail = useRef<BladeTrailHandle>(null);
  const flare = useRef<THREE.Sprite>(null);

  const pose = useMemo(() => createSwordPose(), []);
  const tip = useMemo(() => new THREE.Vector3(), []);
  const inner = useMemo(() => new THREE.Vector3(), []);
  const previousTip = useMemo(() => new THREE.Vector3(), []);
  const hasPreviousTip = useRef(false);
  /** Latched swing intensity: snaps up with the blade, decays on its own. */
  const cut = useRef(0);
  /** The same, but short-lived — the highlight on the edge at the moment of a cut. */
  const flash = useRef(0);
  const glow = useMemo(() => getGlowTexture(), []);

  useFrame((_, delta) => {
    const group = rig.current;
    if (!group || !data) return;

    const dt = THREE.MathUtils.clamp(delta, 1 / 240, 1 / 20);
    const fit = fitToViewport(viewport.width, viewport.height);

    evaluateSword(data.offset, pose);
    onProgress?.(data.offset);

    const scale = pose.scale * fit;
    group.position.copy(pose.position).multiplyScalar(fit);
    group.quaternion.copy(pose.quaternion);
    group.scale.setScalar(scale);

    tip
      .copy(pose.direction)
      .multiplyScalar(BLADE_TIP * scale)
      .add(group.position);
    inner
      .copy(pose.direction)
      .multiplyScalar(TRAIL_INNER * scale)
      .add(group.position);

    // Speed is measured, not authored — so the trail and the flare come for
    // free on every fast segment, and stay away on the slow ones. They also
    // answer to how hard the visitor is scrolling, which is the point.
    const speed = hasPreviousTip.current ? previousTip.distanceTo(tip) / dt : 0;
    previousTip.copy(tip);
    hasPreviousTip.current = true;

    const step = speed * dt;
    const stepLimit = BLADE_TIP * scale * MAX_STEP_SHARE;
    const flick = step > stepLimit ? stepLimit / step : 1;

    const target = THREE.MathUtils.clamp((speed - TRAIL_THRESHOLD) / TRAIL_RANGE, 0, 1) * flick;
    // Both rise instantly and fall on their own, but the flare is gone in a
    // fifth of a second while the ribbon lingers: a highlight is an instant, a
    // blur is a smear.
    cut.current = Math.max(target, cut.current * Math.pow(0.02, dt));
    flash.current = Math.max(target, flash.current * Math.pow(0.0004, dt));

    trail.current?.push(tip, inner, cut.current * 0.65, dt);

    const sprite = flare.current;
    if (sprite) {
      sprite.position
        .copy(pose.direction)
        .multiplyScalar(BLADE_TIP * 0.97 * scale)
        .add(group.position);
      sprite.scale.setScalar((0.12 + flash.current * 0.7) * Math.max(fit, 0.35));
      (sprite.material as THREE.SpriteMaterial).opacity = flash.current * 0.5;
      sprite.visible = flash.current > 0.01;
    }
  });

  return (
    <>
      <group ref={rig}>
        <SwordModel />
      </group>

      <BladeTrail ref={trail} />

      <sprite ref={flare} visible={false} renderOrder={3}>
        <spriteMaterial
          map={glow}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>
    </>
  );
};

export default SwordRig;
