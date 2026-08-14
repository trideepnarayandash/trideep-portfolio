import { Ring } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import HexFloor from "./HexFloor";

export default function ProjectPlatform() {
  const ring1 = useRef();
  const ring2 = useRef();

  useFrame((_, delta) => {
    if (ring1.current)
      ring1.current.rotation.z += delta * 0.02;

    if (ring2.current)
      ring2.current.rotation.z -= delta * 0.03;
  });

  return (
    <group position={[0, -2.2, 0]}>

      {/* Main Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <circleGeometry args={[8, 128]} />

        <meshStandardMaterial
          color="#17171D"
          metalness={0.9}
          roughness={0.35}
        />
      </mesh>

      {/* Hexagonal Floor */}
         <HexFloor />

      {/* Inner Metal Disc */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.002, 0]}
      >
        <circleGeometry args={[5.8, 128]} />

        <meshStandardMaterial
          color="#202028"
          metalness={1}
          roughness={0.25}
        />
      </mesh>

      {/* Purple Ring */}
      <Ring
        ref={ring1}
        args={[3.6, 3.75, 128]}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.004, 0]}
      >
        <meshBasicMaterial
          color="#8B5CF6"
          toneMapped={false}
        />
      </Ring>

      {/* Outer Ring */}
      <Ring
        ref={ring2}
        args={[6.2, 6.35, 128]}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.005, 0]}
      >
        <meshBasicMaterial
          color="#6D28D9"
          toneMapped={false}
        />
      </Ring>

      {/* Center Hub */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.8, 1.1, 0.12, 64]} />

        <meshStandardMaterial
          color="#2A233D"
          emissive="#7C3AED"
          emissiveIntensity={0.4}
        />
      </mesh>

    </group>
  );
}