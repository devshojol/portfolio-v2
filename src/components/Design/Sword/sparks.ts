import * as THREE from "three";
import { createRng } from "@/utils/rng";

export const SPARKS = 140;

/** Builds the finale's spark shower: a seeded launch velocity per spark and the geometry they are written into. */
export const createSparkBurst = () => {
  const rand = createRng(4231);
  const dirs: THREE.Vector3[] = [];
  for (let i = 0; i < SPARKS; i++) {
    const angle = rand() * Math.PI * 2;
    const lift = 0.15 + rand() * 0.95;
    const speed = 0.7 + rand() * 2.4;
    dirs.push(new THREE.Vector3(Math.cos(angle), lift, Math.sin(angle) * 0.6).normalize().multiplyScalar(speed));
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(SPARKS * 3), 3));
  return { geometry: geo, directions: dirs };
};
