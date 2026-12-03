import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";
import OfficeAnimation from "./OfficeAnimation";

/** Folder content with the office model; the canvas mounts after a short delay so the window opens first. */
const Office = () => {
  const [showModel, setShowModel] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowModel(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-full w-full">
      {showModel && (
        <Canvas camera={{ fov: 10, position: [10, 0, 10] }} resize={{ offsetSize: true }}>
          <OfficeAnimation />
        </Canvas>
      )}
    </div>
  );
};

export default Office;
