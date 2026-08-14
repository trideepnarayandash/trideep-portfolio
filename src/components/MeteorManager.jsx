import { Trail } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";

function SingleMeteor({ meteor }) {
  const ref = useRef();

  const delay = useRef(2 + Math.random() * 2);

  useFrame((_, delta) => {
    if (!ref.current) return;

    // Wait before spawning
    if (delay.current > 0) {
      delay.current -= delta;
      ref.current.visible = false;
      return;
    }

    ref.current.visible = true;

    ref.current.position.x += meteor.direction.x * meteor.speed * delta;
    ref.current.position.y += meteor.direction.y * meteor.speed * delta;
    ref.current.position.z += meteor.direction.z * meteor.speed * delta;

    const out =
      ref.current.position.x < -55 ||
      ref.current.position.x > 55 ||
      ref.current.position.y < -25 ||
      ref.current.position.y > 40;

    if (out) {
      delay.current = 2.5 + Math.random() * 1.5;

      const fromLeft = Math.random() > 0.5;

      // Random spawn
      const x = fromLeft ? -45 : 45;
      const y = 8 + Math.random() * 20;
      const z = -20 - Math.random() * 25;

      ref.current.position.set(x, y, z);

      // Random scale
      const scale = 0.6 + Math.random() * 1.2;
      ref.current.scale.setScalar(scale);

      // Random speed
      meteor.speed = 8 + Math.random() * 10;

      // Random angle
      meteor.direction.x = fromLeft ? 1 : -1;
      meteor.direction.y = -(0.2 + Math.random() * 0.45);
      meteor.direction.z = 0;
    }
  });

  return (
    <Trail
      width={meteor.width}
      length={meteor.length}
      attenuation={(t) => t}
      color="#B794F4"
    >
      <mesh
        ref={ref}
        visible={false}
        position={[
          meteor.spawn.x,
          meteor.spawn.y,
          meteor.spawn.z,
        ]}
      >
        <sphereGeometry args={[meteor.size, 12, 12]} />

        <meshBasicMaterial
          color="#F5F3FF"
          toneMapped={false}
        />
      </mesh>
    </Trail>
  );
}

export default function MeteorManager() {
  const meteors = useMemo(
    () => [
      {
        spawn: {
          x: 45,
          y: 20,
          z: -30,
        },
        direction: {
          x: -1,
          y: -0.35,
          z: 0,
        },
        speed: 12,
        size: 0.06,
        width: 0.18,
        length: 3,
      },
      {
        spawn: {
          x: -45,
          y: 25,
          z: -40,
        },
        direction: {
          x: 1,
          y: -0.4,
          z: 0,
        },
        speed: 10,
        size: 0.08,
        width: 0.20,
        length: 3.5,
      },
    ],
    []
  );

  return (
    <>
      {meteors.map((meteor, index) => (
        <SingleMeteor
          key={index}
          meteor={meteor}
        />
      ))}
    </>
  );
}