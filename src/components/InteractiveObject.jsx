import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function InteractiveObject({
  children,
  glowColor = "#8B5CF6",
  onClick,
}) {
  const group = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (!group.current) return;

    // Smooth scale
    const targetScale = hovered ? 1.05 : 1;

    group.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.08
    );

    // Slight lift
    group.current.position.y = THREE.MathUtils.lerp(
      group.current.position.y,
      hovered ? 0.08 : 0,
      0.08
    );
  });

  useEffect(() => {
    if (!group.current) return;

    group.current.traverse((child) => {
      if (!child.isMesh || !child.material) return;

      // Clone material so only THIS object changes
      child.material = child.material.clone();

      if ("emissive" in child.material) {
        child.material.emissive = new THREE.Color(glowColor);

        child.material.emissiveIntensity = hovered ? 2 : 0;
      }
    });
  }, [hovered, glowColor]);

  return (
    <group
      ref={group}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
        setHovered(true);
      }}
      onPointerOut={() => {
        document.body.style.cursor = "default";
        setHovered(false);
      }}
      onClick={onClick}
    >
      {children}
    </group>
  );
}