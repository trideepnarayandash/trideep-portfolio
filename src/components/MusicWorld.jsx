import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";


/* =========================================================
   FLOATING PARTICLE ORBIT
========================================================= */

function MusicParticles({ playing }) {
  const ref = useRef();

  const positions = useMemo(() => {
    const count = 240;
    const radius = 12;

    const data = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const angle =
        (i / count) * Math.PI * 2;

      // Slightly irregular radius
      const r =
        radius +
        Math.sin(i * 2.7) * 0.35 +
        ((i * 17) % 10) * 0.025;

      // Floating vertical variation
      const y =
        Math.sin(i * 1.7) * 0.7 +
        Math.cos(i * 0.8) * 0.25;

      data[i * 3] =
        Math.cos(angle) * r;

      data[i * 3 + 1] =
        y;

      data[i * 3 + 2] =
        Math.sin(angle) * r;
    }

    return data;
  }, []);


  useFrame((state) => {
    if (!ref.current) return;

    const time =
      state.clock.getElapsedTime();

    // Slow cinematic rotation
    ref.current.rotation.y =
      time * (playing ? 0.045 : 0.018);

    // Very subtle vertical movement
    ref.current.rotation.x =
      Math.sin(time * 0.3) * 0.08;

    // Slight breathing effect
    const scale =
      playing
        ? 1 + Math.sin(time * 2.5) * 0.025
        : 1;

    ref.current.scale.set(
      scale,
      scale,
      scale
    );
  });


  return (
    <points
      ref={ref}
      position={[0, 0, 0]}
    >

      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#A78BFA"
        size={0.045}
        transparent
        opacity={playing ? 0.65 : 0.38}
        sizeAttenuation
        depthWrite={false}
      />

    </points>
  );
}


/* =========================================================
   MUSIC WORLD
========================================================= */

export default function MusicWorld({
  playing = false,
}) {

  const coreRef = useRef();

  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const ring4Ref = useRef();

  const particlesRef = useRef();
  const dnaRef = useRef();


  /* =======================================================
     EXISTING PARTICLES
  ======================================================= */

  const particlePositions = useMemo(() => {

    const count = 80;

    const positions =
      new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {

      const angle =
        (i / count) * Math.PI * 2;

      const radius =
        2.5 + (i % 7) * 0.35;

      positions[i * 3] =
        Math.cos(angle) * radius;

      positions[i * 3 + 1] =
        ((i % 9) - 4) * 0.35;

      positions[i * 3 + 2] =
        Math.sin(angle) * radius;
    }

    return positions;

  }, []);


  /* =======================================================
     DNA HELIX DATA
  ======================================================= */

  const dnaPoints = useMemo(() => {

    const points = [];

    const count = 28;
    const height = 5.5;
    const radius = 1.35;

    for (let i = 0; i < count; i++) {

      const t =
        i / (count - 1);

      const y =
        -height / 2 +
        t * height;

      const angle =
        t * Math.PI * 4;

      const x1 =
        Math.cos(angle) * radius;

      const z1 =
        Math.sin(angle) * radius;

      const x2 =
        Math.cos(angle + Math.PI) *
        radius;

      const z2 =
        Math.sin(angle + Math.PI) *
        radius;

      points.push({
        x1,
        y,
        z1,
        x2,
        z2,
        angle,
      });
    }

    return points;

  }, []);


  /* =======================================================
     ANIMATION
  ======================================================= */

  useFrame((state) => {

    const time =
      state.clock.getElapsedTime();


    /* CORE */

    const corePulse =
      playing
        ? 1 +
          Math.sin(time * 5) * 0.15
        : 1 +
          Math.sin(time * 1.5) * 0.025;

    if (coreRef.current) {

      coreRef.current.scale.lerp(
        new THREE.Vector3(
          corePulse,
          corePulse,
          corePulse
        ),
        0.08
      );

      coreRef.current.rotation.y +=
        playing
          ? 0.012
          : 0.002;
    }


    /* RING 1 */

    if (ring1Ref.current) {

      ring1Ref.current.rotation.z +=
        playing
          ? 0.012
          : 0.002;

      const scale =
        playing
          ? 1 +
            Math.sin(time * 4) * 0.12
          : 1;

      ring1Ref.current.scale.set(
        scale,
        scale,
        scale
      );
    }


    /* RING 2 */

    if (ring2Ref.current) {

      ring2Ref.current.rotation.x +=
        playing
          ? 0.009
          : 0.001;

      ring2Ref.current.rotation.y -=
        playing
          ? 0.005
          : 0.001;
    }


    /* RING 3 */

    if (ring3Ref.current) {

      ring3Ref.current.rotation.z -=
        playing
          ? 0.007
          : 0.001;
    }


    /* RING 4 */

    if (ring4Ref.current) {

      ring4Ref.current.rotation.x +=
        playing
          ? 0.004
          : 0.0008;

      ring4Ref.current.rotation.z +=
        playing
          ? 0.006
          : 0.001;
    }


    /* EXISTING PARTICLES */

    if (particlesRef.current) {

      particlesRef.current.rotation.y +=
        playing
          ? 0.006
          : 0.001;

      particlesRef.current.rotation.x =
        Math.sin(time * 0.4) * 0.15;

      const particleScale =
        playing
          ? 1 +
            Math.sin(time * 4) * 0.08
          : 1;

      particlesRef.current.scale.set(
        particleScale,
        particleScale,
        particleScale
      );
    }


    /* DNA */

    if (dnaRef.current) {

      dnaRef.current.rotation.y +=
        playing
          ? 0.012
          : 0.002;

      dnaRef.current.rotation.z =
        Math.sin(time * 0.4) * 0.08;

      const dnaScale =
        playing
          ? 1 +
            Math.sin(time * 3) * 0.06
          : 1;

      dnaRef.current.scale.set(
        dnaScale,
        dnaScale,
        dnaScale
      );
    }

  });


  return (

    <group
      position={[
        9,
        -7.2,
        -11.2,
      ]}
    >

      {/* =================================================
          LARGE FLOATING PARTICLE RING
      ================================================= */}

      <group
        position={[0, 0, -1.5]}
        rotation={[0.15, 0, 0]}
      >

        <MusicParticles
          playing={playing}
        />

      </group>


      {/* =================================================
          CENTRAL CORE
      ================================================= */}

      <mesh ref={coreRef}>

        <sphereGeometry
          args={[
            0.99,
            32,
            32,
          ]}
        />

        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#7C3AED"
          emissiveIntensity={
            playing ? 6 : 2
          }
          roughness={0.15}
          metalness={0.2}
        />

      </mesh>


      {/* =================================================
          WHITE ENERGY CENTER
      ================================================= */}

      <mesh scale={0.35}>

        <sphereGeometry
          args={[
            1,
            24,
            24,
          ]}
        />

        <meshBasicMaterial
          color="#FFFFFF"
        />

      </mesh>


      {/* =================================================
          INNER GLOW
      ================================================= */}

      <mesh scale={1.35}>

        <sphereGeometry
          args={[
            0.65,
            32,
            32,
          ]}
        />

        <meshBasicMaterial
          color="#A855F7"
          transparent
          opacity={
            playing ? 0.12 : 0.06
          }
        />

      </mesh>


      {/* =================================================
          RING 1
      ================================================= */}

      <mesh
        ref={ring1Ref}
        rotation={[
          0.8,
          0.2,
          0,
        ]}
      >

        <torusGeometry
          args={[
            1.25,
            0.025,
            16,
            100,
          ]}
        />

        <meshBasicMaterial
          color="#C084FC"
          transparent
          opacity={0.8}
        />

      </mesh>


      {/* =================================================
          RING 2
      ================================================= */}

      <mesh
        ref={ring2Ref}
        rotation={[
          1.2,
          0.5,
          0.4,
        ]}
      >

        <torusGeometry
          args={[
            1.7,
            0.018,
            16,
            100,
          ]}
        />

        <meshBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.65}
        />

      </mesh>


      {/* =================================================
          RING 3
      ================================================= */}

      <mesh
        ref={ring3Ref}
        rotation={[
          0.3,
          1,
          0.8,
        ]}
      >

        <torusGeometry
          args={[
            2.15,
            0.015,
            16,
            100,
          ]}
        />

        <meshBasicMaterial
          color="#EC4899"
          transparent
          opacity={0.55}
        />

      </mesh>


      {/* =================================================
          OUTER RING
      ================================================= */}

      <mesh
        ref={ring4Ref}
        rotation={[
          0.5,
          0.8,
          0.2,
        ]}
      >

        <torusGeometry
          args={[
            2.65,
            0.01,
            16,
            100,
          ]}
        />

        <meshBasicMaterial
          color="#7C3AED"
          transparent
          opacity={0.35}
        />

      </mesh>


      {/* =================================================
          MUSIC DNA
      ================================================= */}

      <group
        ref={dnaRef}
        position={[0, 0, 2.5]}
        scale={2}
      >

        {/* LEFT HELIX */}

        <mesh>

          <tubeGeometry
            args={[
              new THREE.CatmullRomCurve3(
                Array.from(
                  { length: 30 },
                  (_, i) => {

                    const t = i / 29;

                    return new THREE.Vector3(
                      Math.cos(
                        t * Math.PI * 4
                      ) * 1.4,

                      -2.8 +
                        t * 5.6,

                      Math.sin(
                        t * Math.PI * 4
                      ) * 1.4
                    );
                  }
                )
              ),
              64,
              0.018,
              8,
              false,
            ]}
          />

          <meshBasicMaterial
            color="#C084FC"
            transparent
            opacity={
              playing ? 0.9 : 0.35
            }
          />

        </mesh>


        {/* RIGHT HELIX */}

        <mesh>

          <tubeGeometry
            args={[
              new THREE.CatmullRomCurve3(
                Array.from(
                  { length: 30 },
                  (_, i) => {

                    const t = i / 29;

                    return new THREE.Vector3(
                      Math.cos(
                        t * Math.PI * 4 +
                        Math.PI
                      ) * 1.4,

                      -2.8 +
                        t * 5.6,

                      Math.sin(
                        t * Math.PI * 4 +
                        Math.PI
                      ) * 1.4
                    );
                  }
                )
              ),
              64,
              0.018,
              8,
              false,
            ]}
          />

          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={
              playing ? 0.9 : 0.35
            }
          />

        </mesh>


        {/* DNA CONNECTORS */}

        {Array.from(
          { length: 10 },
          (_, i) => {

            const t = i / 9;

            const y =
              -2.8 + t * 5.6;

            const angle =
              t * Math.PI * 4;

            const x =
              Math.cos(angle) * 1.4;

            const z =
              Math.sin(angle) * 1.4;

            const x2 =
              Math.cos(
                angle + Math.PI
              ) * 1.4;

            const z2 =
              Math.sin(
                angle + Math.PI
              ) * 1.4;

            return (

              <mesh
                key={i}
                position={[
                  0,
                  y,
                  0,
                ]}
                rotation={[
                  0,
                  Math.atan2(
                    z2 - z,
                    x2 - x
                  ),
                  0,
                ]}
              >

                <cylinderGeometry
                  args={[
                    0.025,
                    0.025,
                    2.8,
                    8,
                  ]}
                />

                <meshBasicMaterial
                  color="#EC4899"
                  transparent
                  opacity={
                    playing
                      ? 0.8
                      : 0.3
                  }
                />

              </mesh>

            );
          }
        )}

      </group>


      {/* =================================================
          EXISTING PARTICLE FIELD
      ================================================= */}

      <points
        ref={particlesRef}
      >

        <bufferGeometry>

          <bufferAttribute
            attach="attributes-position"
            count={80}
            array={particlePositions}
            itemSize={3}
          />

        </bufferGeometry>

        <pointsMaterial
          color="#D8B4FE"
          size={0.09}
          transparent
          opacity={
            playing ? 0.35 : 0.15
          }
          sizeAttenuation
        />

      </points>


      {/* =================================================
          ENERGY LIGHT
      ================================================= */}

      <pointLight
        color="#8B5CF6"
        intensity={
          playing ? 45 : 12
        }
        distance={10}
        decay={2}
      />

    </group>
  );
}