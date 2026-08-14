import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { DoubleSide } from "three";

export default function Nebula() {
  const nebula = useRef();

  useFrame((_, delta) => {
    if (!nebula.current) return;

    nebula.current.rotation.z += delta * 0.0008;
    nebula.current.rotation.y += delta * 0.0003;
  });

  return (
    <group position={[0, 10, -320]}>
      {/* Purple Cloud */}
      <mesh ref={nebula} rotation={[0, 0, 0.4]}>
        <planeGeometry args={[320, 180]} />

        <meshBasicMaterial
          color="#7C3AED"
          transparent
          opacity={0.06}
          side={DoubleSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Blue Cloud */}
      <mesh position={[40, -15, -8]} rotation={[0, 0, -0.25]}>
        <planeGeometry args={[220, 120]} />

        <meshBasicMaterial
          color="#2563EB"
          transparent
          opacity={0.035}
          side={DoubleSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Pink Highlight */}
      <mesh position={[-45, 20, -5]} rotation={[0, 0, 0.7]}>
        <planeGeometry args={[160, 100]} />

        <meshBasicMaterial
          color="#EC4899"
          transparent
          opacity={0.025}
          side={DoubleSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}