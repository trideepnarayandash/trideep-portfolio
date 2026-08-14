import { useGLTF } from "@react-three/drei";

export default function FloatingIsland() {
  const { scene } = useGLTF("/models/floating_island.glb");

  

  return (
    <primitive
      object={scene}
      position={[2.2, -2.6, -15]}
      scale={0.7}
      
    />
  );
}