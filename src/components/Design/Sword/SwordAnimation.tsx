"use client";

import { Environment, ScrollControls } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import Backdrop from "./Backdrop";
import CameraRig from "./CameraRig";
import Finale from "./Finale";
import Motes from "./Motes";
import SlashMarks from "./SlashMarks";
import SwordRig from "./SwordRig";

const HDRI_URL = "https://dl.polyhaven.org/file/ph-assets/HDRIs/exr/4k/studio_small_09_4k.exr";

/** Full sword scene: lighting, backdrop and motes, plus the scroll-driven camera, sword and impact effects. */
const SwordAnimation = ({ onProgress }: { onProgress?: (offset: number) => void }) => {
  return (
    <>
      <color attach="background" args={["#05070d"]} />

      <Environment files={[HDRI_URL]} environmentIntensity={1.15} />
      <ambientLight intensity={0.4} />
      {/* Key from the front right, rim from behind and below — the pair of
          highlights that make a blade read as an edge rather than a bar. */}
      <directionalLight position={[4, 5, 6]} intensity={2.6} color="#eaf4ff" />
      <directionalLight position={[-5, 2, -4]} intensity={2} color="#6fb4ff" />
      <directionalLight position={[6, -2, -3]} intensity={1.3} color="#9fd0ff" />
      <spotLight position={[0, 7, 2]} angle={0.7} penumbra={1} intensity={50} color="#ffffff" />

      <Backdrop />
      <Motes />

      <ScrollControls pages={5} damping={0.2}>
        <CameraRig />
        <SwordRig onProgress={onProgress} />
        <SlashMarks />
        <Finale />
      </ScrollControls>

      <EffectComposer enableNormalPass={false}>
        <Bloom intensity={0.7} luminanceThreshold={0.45} luminanceSmoothing={0.35} mipmapBlur radius={0.78} />
        <Vignette eskil={false} offset={0.22} darkness={0.92} />
      </EffectComposer>
    </>
  );
};

export default SwordAnimation;
