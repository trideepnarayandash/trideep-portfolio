import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export default function MilkyWay() {
  const galaxy = useRef();

  useFrame((_, delta) => {
    if (galaxy.current) {
      galaxy.current.rotation.z += delta * 0.001;
    }
  });

  return (
    <mesh
      ref={galaxy}
      position={[0, 20, -450]}
      rotation={[0, 0, 0.4]}
    >
      <planeGeometry args={[420, 420]} />

      <meshBasicMaterial
        color="#6D4AFF"
        transparent
        opacity={0.04}
        toneMapped={false}
      />
    </mesh>
  );
}