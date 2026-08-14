import { useGLTF } from "@react-three/drei";

export default function AstronautHelmet(props) {
  const { scene } = useGLTF("/models/astronaut_helmet.glb");

  return <primitive object={scene} {...props} />;
}

useGLTF.preload("/models/astronaut_helmet.glb");