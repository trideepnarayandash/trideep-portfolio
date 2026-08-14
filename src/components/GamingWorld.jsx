import { Float, Stars } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

import GamingController from "../models/GamingController";

/* =========================================================
   CONTROLLER
   ========================================================= */

function CenteredController() {
  const controllerRef = useRef();

  useFrame((state) => {
    if (!controllerRef.current) return;

    const time = state.clock.getElapsedTime();

    // Very subtle vertical floating
    controllerRef.current.position.y =
      Math.sin(time * 0.7) * 0.08;
  });

  return (
    <group
      ref={controllerRef}
      position={[0, 0, -4]}
    >
      <GamingController
        position={[0, 0, 4.3]}
        rotation={[-0.1, 0.8, 0]}
        scale={0.03}
        gamingStyle={true}
      />
    </group>
  );
}


/* =========================================================
   PARTICLES
   ========================================================= */

function Particles() {
  const particlesRef = useRef();

  const positions = [];

  for (let i = 0; i < 180; i++) {
    const angle =
      (i / 180) * Math.PI * 2;

    const radius =
      3.5 + ((i * 17) % 35) * 0.12;

    positions.push(
      Math.cos(angle) * radius,
      ((i * 13) % 20) * 0.12 - 1.2,
      Math.sin(angle) * radius - 4
    );
  }

  useFrame((state) => {
    if (!particlesRef.current) return;

    particlesRef.current.rotation.y =
      state.clock.getElapsedTime() * 0.018;
  });

  return (
    <points ref={particlesRef}>

      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={new Float32Array(positions)}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#C4B5FD"
        size={0.028}
        transparent
        opacity={0.42}
        sizeAttenuation
        depthWrite={false}
      />

    </points>
  );
}


/* =========================================================
   GAMING WORLD
   ========================================================= */

export default function GamingWorld() {
  return (
    <group>

      {/* ================================================= */}
      {/* STAR FIELD */}
      {/* ================================================= */}

      <Stars
        radius={120}
        depth={60}
        count={3500}
        factor={3}
        saturation={0}
        fade
        speed={0.18}
      />


      {/* ================================================= */}
      {/* BASE LIGHT
          Keeps controller dark instead of washed out
      ================================================= */}

      <ambientLight intensity={0.18} />


      {/* ================================================= */}
      {/* PURPLE BACK/RIM LIGHT
      ================================================= */}

      <pointLight
        position={[-2.8, 1.5, -5]}
        color="#7C3AED"
        intensity={5}
        distance={7}
        decay={2}
      />


      {/* ================================================= */}
      {/* CYAN SIDE LIGHT
      ================================================= */}

      <pointLight
        position={[3, 0.8, -3]}
        color="#38BDF8"
        intensity={3}
        distance={6}
        decay={2}
      />


      {/* ================================================= */}
      {/* SOFT FRONT LIGHT
          Prevents the controller from becoming too dark
      ================================================= */}

      <pointLight
        position={[0, 1.5, 1]}
        color="#A78BFA"
        intensity={2}
        distance={5}
        decay={2}
      />


      {/* ================================================= */}
      {/* CONTROLLER */}
      {/* ================================================= */}

      <Float
        speed={1}
        rotationIntensity={0}
        floatIntensity={0.05}
      >
        <CenteredController />
      </Float>


      {/* ================================================= */}
      {/* PARTICLES */}
      {/* ================================================= */}

      <Particles />

    </group>
  );
}