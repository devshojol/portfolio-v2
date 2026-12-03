"use client";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

/** A shard riding fixed on its ring's tilted plane, drifting around it. */
const OrbitalShard = ({ radius, tiltX, tiltZ, speed, offset, color, size }) => {
  const orbit = useRef();
  const spin = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + offset;
    orbit.current.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius);
    spin.current.rotation.x += 0.01;
    spin.current.rotation.y += 0.015;
  });
  return (
    <group rotation={[tiltX, 0, tiltZ]}>
      <group ref={orbit}>
        <mesh ref={spin}>
          <tetrahedronGeometry args={[size, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.7}
            roughness={0.3}
            metalness={0.6}
          />
        </mesh>
      </group>
    </group>
  );
};

export default OrbitalShard;
