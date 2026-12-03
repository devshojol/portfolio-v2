"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { AURORA_FRAGMENT_SHADER, AURORA_VERTEX_SHADER } from "@/constants/auroraShader";

/** Full-viewport plane running the aurora shader; feeds it time, resolution and an eased pointer position and speed. */
const AuroraPlane = () => {
  const { viewport, size } = useThree();
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const mouse = useRef({ x: 0.5, y: 0.5, active: 0, speed: 0 });
  // Mutated every frame, so it lives in a ref rather than a memo.
  const eased = useRef({ x: 0.5, y: 0.5 });

  const uniforms = useMemo(
    () => ({
      uResolution: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseActive: { value: 0 },
      uMouseSpeed: { value: 0 },
      // Site palette, each stop taken below its token value so the field
      // stays a backdrop: void base, midnight/indigo body, and the cyan
      // accent reserved for the one bright ribbon.
      uBase: { value: new THREE.Color("#04070d") },
      uNavy: { value: new THREE.Color("#0f2260") },
      uIndigo: { value: new THREE.Color("#2a2a8f") },
      uViolet: { value: new THREE.Color("#50239c") },
      uTeal: { value: new THREE.Color("#0b6d80") },
      uCyan: { value: new THREE.Color("#1a9caa") },
    }),
    []
  );

  useEffect(() => {
    let lastX = 0.5;
    let lastY = 0.5;

    const handleMove = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = 1 - e.clientY / window.innerHeight;
      // Distance covered since the previous event drives the swirl strength.
      // Clamped so a fast flick across the screen doesn't tear the field.
      mouse.current.speed = Math.min(Math.hypot(x - lastX, y - lastY) * 12, 1);
      lastX = x;
      lastY = y;
      mouse.current.x = x;
      mouse.current.y = y;
      mouse.current.active = 1;
    };
    const handleLeave = () => {
      mouse.current.active = 0;
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  useFrame(({ clock }) => {
    const mat = materialRef.current;
    if (!mat) return;
    mat.uniforms.uTime.value = clock.elapsedTime;
    mat.uniforms.uResolution.value.set(size.width, size.height);

    const e = eased.current;
    e.x += (mouse.current.x - e.x) * 0.08;
    e.y += (mouse.current.y - e.y) * 0.08;
    mat.uniforms.uMouse.value.set(e.x, e.y);

    mat.uniforms.uMouseActive.value += (mouse.current.active - mat.uniforms.uMouseActive.value) * 0.05;

    // Speed decays on its own; pointermove only ever pushes it back up, so
    // the swirl unwinds smoothly the moment the pointer stops.
    mat.uniforms.uMouseSpeed.value += (mouse.current.speed - mat.uniforms.uMouseSpeed.value) * 0.12;
    mouse.current.speed *= 0.9;
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={AURORA_VERTEX_SHADER}
        fragmentShader={AURORA_FRAGMENT_SHADER}
        uniforms={uniforms}
      />
    </mesh>
  );
};

/** Orthographic canvas hosting the aurora shader plane. Loaded client-side only by `AuroraGradient`. */
const AuroraCanvas = () => {
  return (
    <Canvas
      dpr={[1, 1.5]}
      orthographic
      camera={{ position: [0, 0, 1], zoom: 1, near: 0, far: 2 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}>
      <AuroraPlane />
    </Canvas>
  );
};

export default AuroraCanvas;
