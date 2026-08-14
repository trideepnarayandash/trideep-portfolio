import { Float } from "@react-three/drei";

import FloatingIsland from "../models/FloatingIsland";
import Laptop from "../models/Laptop";
import Camera from "../models/Camera";
import GamingController from "../models/GamingController";
import Headphone from "../models/Headphone";
import AstronautHelmet from "../models/AstronautHelmet";

import InteractiveObject from "../components/InteractiveObject";

export default function HeroScene({
  
  setFocusedObject,
}) {
  return (
    <>
      {/* Floating Island */}
      <Float speed={1} rotationIntensity={0.15} floatIntensity={0.2}>
        <FloatingIsland
          position={[2.2, -2.6, -15]}
          scale={0.7}
        />
      </Float>

      {/* Laptop */}
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.25}>
        <InteractiveObject
          glowColor="#8B5CF6"
          onClick={() => setFocusedObject("laptop")}
        >
          <group position={[2.5, -4.6, -15]}>

            <Laptop scale={2} />

           

          </group>
        </InteractiveObject>
      </Float>

      {/* Gaming Controller */}
      <Float speed={2.4} rotationIntensity={0.4} floatIntensity={0.45}>
        <InteractiveObject
          glowColor="#FFFFFF"
          onClick={() => setFocusedObject("controller")}
        >
          <GamingController
            position={[10, 0.95, -13.85]}
            rotation={[0.25, -0.6, 0]}
            scale={0.02}
          />
        </InteractiveObject>
      </Float>

      {/* Camera */}
      <Float speed={1.7} rotationIntensity={0.25} floatIntensity={0.35}>
        <InteractiveObject
          glowColor="#71f3d9"
          onClick={() => setFocusedObject("camera")}
        >
          <Camera
            position={[7.95, 5.35, -14.45]}
            rotation={[0.8, -0.9, 0.2]}
            scale={0.65}
          />
        </InteractiveObject>
      </Float>

      {/* Headphones */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.35}>
        <InteractiveObject
          glowColor="#eff172"
         onClick={() => setFocusedObject("headphone")}
        >
          <Headphone
            position={[-5.15, 2.7, -14.2]}
            rotation={[0, -0.5, 0]}
            scale={20}
          />
        </InteractiveObject>
      </Float>

      {/* Astronaut Helmet */}
      <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.3}>
        <InteractiveObject
          glowColor="#F59E0B"
          onClick={() => setFocusedObject("astronaut")}
        >
          <AstronautHelmet
            position={[0, 4.8, -14.8]}
            rotation={[0, 0.5, 0]}
            scale={0.07}
          />
        </InteractiveObject>
      </Float>
    </>
  );
}