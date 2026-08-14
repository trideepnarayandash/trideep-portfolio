import { useGLTF } from "@react-three/drei";


export default function Headphone() {
  const { scene } = useGLTF("/models/headphone.glb");

  

  return (
    <primitive
      object={scene}
      position={[-5.15, 2.70, -14.2]}
      rotation={[0, -0.5, 0]}
      scale={20}
    />
  );
}

useGLTF.preload("/models/headphone.glb");