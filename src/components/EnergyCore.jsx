import { Sphere } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export default function EnergyCore() {
  const core = useRef();
  const glow = useRef();

  useFrame((state, delta) => {
    if (core.current) {
      core.current.rotation.y += delta * 0.4;

      const pulse =
        1 + Math.sin(state.clock.elapsedTime * 2) * 0.08;

      core.current.scale.setScalar(pulse);
    }

    if (glow.current) {
      glow.current.rotation.y -= delta * 0.2;
    }
  });

  return (
    <group position={[0, -1.1, 0]}>

      {/* Core */}
      <Sphere ref={core} args={[0.45, 32, 32]}>
        <meshPhysicalMaterial
          color="#B388FF"
          emissive="#7C3AED"
          emissiveIntensity={2}
          transmission={0.9}
          roughness={0}
          thickness={0.6}
        />
      </Sphere>

      {/* Glow Shell */}
      <Sphere
        ref={glow}
        args={[0.7, 24, 24]}
      >
        <meshBasicMaterial
          color="#8B5CF6"
          transparent
          opacity={0.12}
        />
      </Sphere>

    </group>
  );
}