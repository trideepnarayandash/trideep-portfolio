import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function ParallaxController({ children, intensity = 1 }) {
  const group = useRef();
  const { mouse } = useThree();

  const target = new THREE.Vector3();
  const current = new THREE.Vector3();

  useFrame((_, delta) => {
    target.set(
      mouse.x * intensity,
      mouse.y * intensity,
      0
    );

    current.lerp(target, delta * 2.5);

    if (group.current) {
      group.current.position.x = current.x;
      group.current.position.y = current.y;
    }
  });

  return (
    <group ref={group}>
      {children}
    </group>
  );
}