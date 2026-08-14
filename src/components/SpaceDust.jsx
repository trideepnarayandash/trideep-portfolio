import { useMemo } from "react";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

const DUST_COUNT = 2500;

const positions = new Float32Array(DUST_COUNT * 3);

for (let i = 0; i < DUST_COUNT; i++) {
  positions[i * 3] = THREE.MathUtils.randFloatSpread(450);
  positions[i * 3 + 1] = THREE.MathUtils.randFloatSpread(220);
  positions[i * 3 + 2] = THREE.MathUtils.randFloat(-450, -40);
}

export default function SpaceDust() {
  const points = useMemo(() => positions, []);

  return (
    <Points positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#CFA8FF"
        size={0.18}
        sizeAttenuation
        depthWrite={false}
        opacity={0.28}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}