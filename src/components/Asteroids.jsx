import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

const COLORS = [
  "#474747",
  "#585858",
  "#676767",
  "#52495E",
  "#5D5D5D",
];

// Generate asteroid data ONCE when the module loads
const ASTEROID_DATA = Array.from({ length: 20 }, (_, i) => {
  const isLarge = i < 3;

  return {
    position: [
      THREE.MathUtils.randFloat(-170, 170),
      THREE.MathUtils.randFloat(-35, 80),
      THREE.MathUtils.randFloat(-420, -140),
    ],

    scale: isLarge
      ? THREE.MathUtils.randFloat(1.8, 3.2)
      : THREE.MathUtils.randFloat(0.18, 0.8),

    rotationSpeed: THREE.MathUtils.randFloat(0.03, 0.16),

    floatSpeed: THREE.MathUtils.randFloat(0.08, 0.25),

    offset: THREE.MathUtils.randFloat(0, Math.PI * 2),

    scaleMultiplier: [
      THREE.MathUtils.randFloat(0.8, 1.3),
      THREE.MathUtils.randFloat(0.8, 1.3),
      THREE.MathUtils.randFloat(0.8, 1.3),
    ],

    color: COLORS[i % COLORS.length],
  };
});

function Asteroid({
  position,
  scale,
  color,
  rotationSpeed,
  floatSpeed,
  offset,
  scaleMultiplier,
}) {
  const ref = useRef();

  useFrame((state, delta) => {
    if (!ref.current) return;

    ref.current.rotation.x += rotationSpeed * delta;
    ref.current.rotation.y += rotationSpeed * 0.6 * delta;
    ref.current.rotation.z += rotationSpeed * 0.35 * delta;

    const t = state.clock.elapsedTime;

    ref.current.position.x =
      position[0] +
      Math.cos(t * floatSpeed + offset) * 0.35;

    ref.current.position.y =
      position[1] +
      Math.sin(t * floatSpeed + offset) * 0.5;

    ref.current.position.z =
      position[2] +
      Math.sin(t * floatSpeed * 0.6 + offset) * 0.25;
  });

  return (
    <mesh
      ref={ref}
      position={position}
      scale={[
        scale * scaleMultiplier[0],
        scale * scaleMultiplier[1],
        scale * scaleMultiplier[2],
      ]}
    >
      <dodecahedronGeometry args={[1, 1]} />

      <meshPhysicalMaterial
        color={color}
        roughness={1}
        metalness={0.02}
        clearcoat={0.05}
        emissive="#2A1145"
        emissiveIntensity={0.12}
      />
    </mesh>
  );
}

export default function Asteroids() {
  return (
    <>
      {ASTEROID_DATA.map((asteroid, index) => (
        <Asteroid
          key={index}
          {...asteroid}
        />
      ))}
    </>
  );
}