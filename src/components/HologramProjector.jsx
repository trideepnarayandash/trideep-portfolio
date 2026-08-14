import { useGLTF } from "@react-three/drei";

export default function HologramProjector() {
  const { scene } = useGLTF("/models/hologram_projector.glb");

  return (
    <primitive
      object={scene}
      position={[-8.5, -11.7, -10]}
      rotation={[0, 0, 0]}
      scale={2.5}
    />
  );
}

useGLTF.preload("/models/hologram_projector.glb");