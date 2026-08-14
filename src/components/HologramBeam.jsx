import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function HologramBeam() {
  const beam = useRef();
  const glow = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (beam.current) {
      beam.current.material.opacity =
        0.18 + Math.sin(t * 2.5) * 0.04;

      beam.current.scale.x =
        1 + Math.sin(t * 2.3) * 0.03;

      beam.current.scale.z =
        1 + Math.sin(t * 2.3) * 0.03;
    }

    if (glow.current) {
      glow.current.rotation.y += 0.003;

      glow.current.material.opacity =
        0.07 + Math.sin(t * 1.8) * 0.02;
    }
  });

  return (
    <group position={[0, 0.8, -15]}>

      {/* Main Beam */}

      <mesh ref={beam}>
        <cylinderGeometry
          args={[
            0.75,
            0.35,
            6,
            64,
            1,
            true,
          ]}
        />

        <meshBasicMaterial
          color="#6EE7FF"
          transparent
          opacity={0.2}
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Outer Glow */}

      <mesh ref={glow}>
        <cylinderGeometry
          args={[
            1.05,
            0.55,
            6.3,
            64,
            1,
            true,
          ]}
        />

        <meshBasicMaterial
          color="#7C3AED"
          transparent
          opacity={0.08}
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Energy Core */}

      <mesh position={[0, -3.05, 0]}>
        <sphereGeometry args={[0.22, 32, 32]} />

        <meshBasicMaterial
          color="#A855F7"
          toneMapped={false}
        />
      </mesh>

      {/* Top Energy Ball */}

      <mesh position={[0, 3.05, 0]}>
        <sphereGeometry args={[0.18, 32, 32]} />

        <meshBasicMaterial
          color="#E0F2FE"
          toneMapped={false}
        />
      </mesh>

    </group>
  );
}