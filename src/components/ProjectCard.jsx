import { RoundedBox, Text } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function ProjectCard({
  title,
  position,
  scale = 1,
  active = false,
}) {
  const group = useRef();

  useFrame((state) => {
    if (!group.current) return;

    // Gentle floating
    group.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 1.5) * 0.05;

    // Slight breathing effect
    const targetScale = active ? scale * 1.03 : scale;

    group.current.scale.lerp(
      {
        x: targetScale,
        y: targetScale,
        z: targetScale,
      },
      0.08
    );
  });

  return (
    <group
      ref={group}
      position={position}
      rotation={[0, 0, 0]}
    >
      {/* Card Body */}
      <RoundedBox
        args={[2.6, 4.3, 0.12]}
        radius={0.12}
        smoothness={8}
      >
        <meshPhysicalMaterial
          color="#0A0815"
          roughness={0.45}
          metalness={0.25}
          clearcoat={1}
          emissive="#6828ff"
          emissiveIntensity={active ? 0.5 : 0.15}
        />
      </RoundedBox>

      {/* Title */}
      <Text
        position={[0, 1.55, 0.08]}
        fontSize={0.18}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {title}
      </Text>

      {/* Divider */}
      <mesh position={[0, 1.15, 0.07]}>
        <boxGeometry args={[1.7, 0.02, 0.01]} />
        <meshBasicMaterial color="#7C3AED" />
      </mesh>

      {/* Thumbnail Placeholder */}
      <mesh position={[0, 0.2, 0.07]}>
        <planeGeometry args={[1.9, 1.2]} />
        <meshBasicMaterial color="#141424" />
      </mesh>

      {/* Description Lines */}
      {[0, -0.25, -0.5].map((y, i) => (
        <mesh key={i} position={[0, y, 0.07]}>
          <planeGeometry
            args={[
              i === 2 ? 1.2 : 1.7,
              0.05,
            ]}
          />
          <meshBasicMaterial color="#6B6B85" />
        </mesh>
      ))}

      {/* Bottom Buttons */}
      <mesh position={[-0.55, -1.55, 0.07]}>
        <planeGeometry args={[0.75, 0.25]} />
        <meshBasicMaterial color="#6D28D9" />
      </mesh>

      <mesh position={[0.55, -1.55, 0.07]}>
        <planeGeometry args={[0.75, 0.25]} />
        <meshBasicMaterial color="#2563EB" />
      </mesh>
    </group>
  );
}