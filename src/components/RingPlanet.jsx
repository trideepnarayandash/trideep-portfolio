import { useFrame } from "@react-three/fiber";
import { DoubleSide } from "three";
import { useRef } from "react";

export default function RingPlanet() {
  const planet = useRef();
  const outerRing = useRef();
  const innerRing = useRef();

  useFrame((_, delta) => {
    if (planet.current) {
      planet.current.rotation.y += delta * 0.005;
    }

    if (outerRing.current) {
      outerRing.current.rotation.z += delta * 0.002;
    }

    if (innerRing.current) {
      innerRing.current.rotation.z -= delta * 0.001;
    }
  });

  return (
    <group position={[130, 45, -220]}>

      {/* Planet */}
      <mesh
        ref={planet}
        rotation={[0.45, 0.3, 0]}
      >
        <sphereGeometry args={[8, 64, 64]} />

        <meshPhysicalMaterial
          color="#34214E"
          roughness={0.95}
          metalness={0.02}
          clearcoat={0.15}
          clearcoatRoughness={0.8}
          emissive="#26113E"
          emissiveIntensity={0.18}
        />
      </mesh>

      {/* Atmosphere */}
      <mesh scale={1.05}>
        <sphereGeometry args={[8, 64, 64]} />

        <meshBasicMaterial
          color="#8B5CF6"
          transparent
          opacity={0.08}
          side={DoubleSide}
          toneMapped={false}
        />
      </mesh>

      {/* Outer Ring */}
      <mesh
        ref={outerRing}
        rotation={[1.15, 0.55, -0.15]}
      >
        <ringGeometry
          args={[10.5, 15.5, 256]}
        />

        <meshBasicMaterial
          color="#C8A2FF"
          transparent
          opacity={0.12}
          side={DoubleSide}
          toneMapped={false}
        />
      </mesh>

      {/* Inner Ring */}
      <mesh
        ref={innerRing}
        rotation={[1.15, 0.55, -0.15]}
      >
        <ringGeometry
          args={[8.8, 10.2, 256]}
        />

        <meshBasicMaterial
          color="#A855F7"
          transparent
          opacity={0.08}
          side={DoubleSide}
          toneMapped={false}
        />
      </mesh>

    </group>
  );
}