import { MeshReflectorMaterial } from "@react-three/drei";

export default function Platform() {
  return (
    <mesh
      position={[2.2, -1.25, -14.7]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <cylinderGeometry args={[3.2, 3.2, 0.2, 64]} />

      <MeshReflectorMaterial
        color="#1a1a2e"
        metalness={1}
        roughness={0.15}
      />
    </mesh>
  );
}