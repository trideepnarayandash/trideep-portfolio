import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  Environment,
  ContactShadows,
} from "@react-three/drei";

import HeroScene from "./HeroScene";
import Effects from "../components/Effects";
import CameraController from "../components/CameraController";
import MeteorManager from "../components/MeteorManager";
import RingPlanet from "../components/RingPlanet";
import SpaceDust from "../components/SpaceDust";
import Moon from "../components/Moon";
import Asteroids from "../components/Asteroids";
import ParallaxController from "../components/ParallaxController";
import ProjectsWorld from "../components/ProjectsWorld";
import MusicWorld from "../components/MusicWorld";
import GamingWorld from "../components/GamingWorld";

export default function Scene({
  currentPage,
  focusedObject,
  setFocusedObject,
  onCameraComplete,
}) {
  const isGaming = currentPage === "gaming";

  return (
    <Canvas
      shadows
      camera={{
        position: [0, 0, 8],
        fov: 45,
      }}
    >

      {/* ================================================= */}
      {/* BACKGROUND */}
      {/* ================================================= */}

      <color
        attach="background"
        args={["#0d0516"]}
      />


      {/* ================================================= */}
      {/* GLOBAL LIGHTING */}
      {/* ================================================= */}

      <ambientLight
        intensity={isGaming ? 0.08 : 0.35}
      />

      <directionalLight
        castShadow
        position={[5, 8, 5]}
        intensity={isGaming ? 0.5 : 3}
        color="#ffffff"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />


      {/* ================================================= */}
      {/* PURPLE GLOBAL LIGHT */}
      {/* ================================================= */}

      <pointLight
        position={[-6, 3, 2]}
        intensity={isGaming ? 2 : 45}
        color="#8B5CF6"
        distance={isGaming ? 8 : 20}
        decay={2}
      />


      {/* ================================================= */}
      {/* CYAN GLOBAL LIGHT */}
      {/* ================================================= */}

      <pointLight
        position={[6, 2, 2]}
        intensity={isGaming ? 1.5 : 35}
        color="#38BDF8"
        distance={isGaming ? 8 : 20}
        decay={2}
      />


      {/* ================================================= */}
      {/* PINK GLOBAL LIGHT */}
      {/* ================================================= */}

      <pointLight
        position={[0, 5, -8]}
        intensity={isGaming ? 1 : 25}
        color="#EC4899"
        distance={isGaming ? 8 : 20}
        decay={2}
      />


      {/* ================================================= */}
      {/* STARS */}
      {/* ================================================= */}

      <Stars
        radius={200}
        depth={100}
        count={9000}
        factor={5}
        saturation={0}
        fade
        speed={0.5}
      />


      {/* ================================================= */}
      {/* HOME WORLD */}
      {/* ================================================= */}

      {currentPage === "home" && (
        <>
          <MeteorManager />

          <ParallaxController intensity={0.5}>
            <RingPlanet />
          </ParallaxController>

          <ParallaxController intensity={0.8}>
            <Asteroids />
          </ParallaxController>

          <ParallaxController intensity={1.2}>
            <SpaceDust />
          </ParallaxController>

          <Moon />

          <HeroScene
            setFocusedObject={setFocusedObject}
          />

          <ContactShadows
            position={[2.2, -4.3, -15]}
            opacity={0.6}
            scale={20}
            blur={3}
            far={5}
          />
        </>
      )}


      {/* ================================================= */}
      {/* PROJECTS WORLD */}
      {/* ================================================= */}

      {currentPage === "projects" && (
        <ProjectsWorld />
      )}


      {/* ================================================= */}
      {/* MUSIC WORLD */}
      {/* ================================================= */}

      {currentPage === "music" && (
        <MusicWorld playing={true} />
      )}


      {/* ================================================= */}
      {/* GAMING WORLD */}
      {/* ================================================= */}

      {currentPage === "gaming" && (
        <GamingWorld />
      )}


      {/* ================================================= */}
      {/* ENVIRONMENT */}
      {/* ================================================= */}

      <Environment preset="night" />


      {/* ================================================= */}
      {/* POST PROCESSING */}
      {/* ================================================= */}

      <Effects />


      {/* ================================================= */}
      {/* CAMERA */}
      {/* ================================================= */}

      <CameraController
        currentPage={currentPage}
        focusedObject={focusedObject}
        onAnimationComplete={onCameraComplete}
      />


      {/* ================================================= */}
      {/* CAMERA CONTROLS */}
      {/* ================================================= */}

      <OrbitControls
        enabled={!focusedObject}
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.55}
        minDistance={7}
        maxDistance={14}
        minPolarAngle={Math.PI / 2.6}
        maxPolarAngle={Math.PI / 1.75}
        minAzimuthAngle={-0.7}
        maxAzimuthAngle={0.7}
      />

    </Canvas>
  );
}