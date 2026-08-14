import { Stars, Sparkles } from "@react-three/drei";

export default function Background() {
  return (
    <>
      {/* Space Background */}
      <color attach="background" args={["#050505"]} />

      {/* Ambient Light */}
      <ambientLight intensity={0.8} />

      {/* Main Light */}
      <directionalLight
        position={[5, 8, 5]}
        intensity={3}
      />

      {/* Space Stars */}
      <Stars
        radius={120}
        depth={80}
        count={7000}
        factor={6}
        saturation={0}
        fade
      />

      {/* Floating Particles */}
      <Sparkles
        count={150}
        scale={30}
        size={2}
        speed={0.3}
      />
    </>
  );
}