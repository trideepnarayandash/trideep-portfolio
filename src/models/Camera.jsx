import { useGLTF } from "@react-three/drei";


export default function Camera() {
  const { scene } = useGLTF("/models/camera.glb");

  
  return (
    <primitive
      object={scene}
      position={[7.95, 5.35, -14.45]}
      rotation={[0.80, -0.90, 0.20]}
      scale={0.65}
    />
  );
}

useGLTF.preload("/models/camera.glb");