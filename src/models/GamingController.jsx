import { useGLTF } from "@react-three/drei";
import { useEffect } from "react";

export default function GamingController({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  gamingStyle = false,
}) {
  const { scene } = useGLTF(
    "/models/gaming_controller.glb"
  );

  useEffect(() => {
    if (!gamingStyle) return;

    scene.traverse((child) => {
      if (!child.isMesh || !child.material) return;

      const materials = Array.isArray(child.material)
        ? child.material
        : [child.material];

      materials.forEach((material) => {
        if (material.emissive) {
          material.emissive.set("#000000");
          material.emissiveIntensity = 0;
          material.needsUpdate = true;
        }
      });
    });
  }, [scene, gamingStyle]);

  return (
    <primitive
      object={scene}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
}

useGLTF.preload(
  "/models/gaming_controller.glb"
);