import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const COUNT = 120;

export default function BeamParticles() {
  const points = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 0.45;
      arr[i * 3 + 1] = Math.random() * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.45;
    }

    return arr;
  }, []);

  useFrame((state) => {
    if (!points.current) return;

    const array = points.current.geometry.attributes.position.array;

    for (let i = 0; i < COUNT; i++) {
      array[i * 3 + 1] += 0.02;

      if (array[i * 3 + 1] > 6)
        array[i * 3 + 1] = 0;
    }

    points.current.geometry.attributes.position.needsUpdate = true;

    points.current.rotation.y =
      state.clock.elapsedTime * 0.15;
  });

  return (
    <points
      ref={points}
      position={[0, -2.2, -15]}
    >
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#A5F3FC"
        size={0.05}
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}