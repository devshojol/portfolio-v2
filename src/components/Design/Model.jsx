"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import OrbitalShard from "./OrbitalShard";

/**
 * Orbital Instrument — signature 3D piece for a single-page "desktop" portfolio.
 *
 * Install first:
 *   npm install three and react-three-fiber
 *
 * Usage (drop near the root of your app, behind your desktop icons/windows):
 *   <OrbitalInstrument />
 *
 * It renders fixed, full-viewport, and pointer-events: none, so it never
 * blocks clicks on your icons/popups — but it still tracks the cursor
 * anywhere on screen (via a window listener, not canvas hover), so it feels
 * alive even when the mouse is over other UI.
 */

// ---- palette (kept out of the components so it's easy to retune) ----
const COLOR_CORE = "#FFEFD6"; // warm ivory glow
const COLOR_A = "#E8A94A"; // molten amber
const COLOR_B = "#6C8EAD"; // cold steel blue
const BG = "#1E1E1E";

// Tracks the cursor across the whole window, independent of canvas hover,
// so the rig reacts even when the pointer is over other UI on top of it.
const useWindowPointer = () => {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const handleMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);
  return pointer;
};

/** Slowly rotating icosahedron with a wireframe shell, at the centre of the instrument. */
const Core = () => {
  const ref = useRef();
  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.15;
    ref.current.rotation.x += delta * 0.08;
  });
  return (
    <group ref={ref}>
      <mesh>
        <icosahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial
          color="#171717"
          emissive={COLOR_CORE}
          emissiveIntensity={0.18}
          roughness={0.25}
          metalness={0.85}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.565, 0]} />
        <meshBasicMaterial color={COLOR_CORE} wireframe transparent opacity={0.45} />
      </mesh>
    </group>
  );
};

/** Thin static torus marking one tilted orbit. */
const Ring = ({ radius, tiltX, tiltZ, color, opacity = 0.3 }) => {
  return (
    <mesh rotation={[tiltX, 0, tiltZ]}>
      <torusGeometry args={[radius, 0.008, 8, 128]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  );
};

// The whole rig tilts toward the cursor (like a compass needle) and spins
// faster the closer the cursor sits to screen-center ("magnetism").
const InstrumentRig = ({ pointerRef, children }) => {
  const group = useRef();
  useFrame((_, delta) => {
    const { x, y } = pointerRef.current;
    group.current.rotation.x += (y * 0.5 - group.current.rotation.x) * 0.04;
    group.current.rotation.y += (x * 0.7 - group.current.rotation.y) * 0.04;
    const pull = Math.hypot(x, y);
    group.current.rotation.y += delta * (0.05 + (1 - pull) * 0.08);
  });
  return <group ref={group}>{children}</group>;
};

/** Fixed, click-through background canvas: a core, three rings and orbiting shards that lean toward the cursor. */
const OrbitalInstrument = () => {
  const pointerRef = useWindowPointer();

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none", // never blocks clicks on icons/popups above it
        zIndex: 0,
        background: BG,
      }}>
      <div style={{ width: "56vmin", height: "56vmin" }}>
        <Canvas camera={{ position: [0, 0, 4], fov: 45 }} gl={{ alpha: true, antialias: true }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[3, 3, 3]} intensity={1.3} color={COLOR_A} />
          <pointLight position={[-3, -2, -3]} intensity={0.7} color={COLOR_B} />

          <InstrumentRig pointerRef={pointerRef}>
            <Core />

            <Ring radius={1.1} tiltX={0.3} tiltZ={0.1} color={COLOR_A} opacity={0.35} />
            <Ring radius={1.4} tiltX={-0.5} tiltZ={0.6} color={COLOR_B} opacity={0.22} />
            <Ring radius={1.7} tiltX={1.1} tiltZ={-0.3} color={COLOR_CORE} opacity={0.12} />

            <OrbitalShard radius={1.1} tiltX={0.3} tiltZ={0.1} speed={0.6} offset={0} color={COLOR_A} size={0.06} />
            <OrbitalShard radius={1.4} tiltX={-0.5} tiltZ={0.6} speed={-0.4} offset={2} color={COLOR_B} size={0.05} />
            <OrbitalShard
              radius={1.7}
              tiltX={1.1}
              tiltZ={-0.3}
              speed={0.25}
              offset={4}
              color={COLOR_CORE}
              size={0.045}
            />
          </InstrumentRig>
        </Canvas>
      </div>
    </div>
  );
};

export default OrbitalInstrument;
