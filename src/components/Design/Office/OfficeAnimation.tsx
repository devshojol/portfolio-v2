"use client";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";

/** Scene content for the office demo: the GLB model under studio lighting with orbit controls. */
const OfficeAnimation = () => {
  const { scene } = useGLTF("./office.glb");
  return (
    <>
      <Environment files={["https://dl.polyhaven.org/file/ph-assets/HDRIs/exr/4k/studio_small_09_4k.exr"]} />
      {/* <ScrollControls pages={3}> */}
      <OrbitControls />
      <group
      // position={[10, 0, 10]}
      >
        <primitive object={scene} />
      </group>
      {/* </ScrollControls> */}
    </>
  );
};

export default OfficeAnimation;
