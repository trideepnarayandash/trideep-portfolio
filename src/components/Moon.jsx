import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export default function Moon() {
  const orbit = useRef();
  const moon = useRef();

  useFrame((_, delta) => {
    if (!orbit.current) return;

    // Orbit around the planet
    orbit.current.rotation.y += delta * 0.035;

    // Moon rotates slowly
    if (moon.current) {
      moon.current.rotation.y += delta * 0.015;
    }
  });

  return (
    <group
      ref={orbit}
      position={[130, 45, -220]} // SAME position as RingPlanet
    >
      <mesh
        ref={moon}
        position={[18, 4, 0]}
      >
        <sphereGeometry args={[1.4, 48, 48]} />

        <meshStandardMaterial
          color="#B8C0D6"
          emissive="#36405A"
          emissiveIntensity={0.12}
          roughness={1}
          metalness={0}
        />
      </mesh>
    </group>
  );
}