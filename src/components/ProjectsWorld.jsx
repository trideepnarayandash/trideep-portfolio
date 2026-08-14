import { Html } from "@react-three/drei";
import ProjectsCarousel from "./ProjectsCarousel";

export default function ProjectsWorld() {
  return (
    <group position={[0, 0, 0]}>
      <Html
        fullscreen
        transform={false}
        zIndexRange={[100, 0]}
      >
        <ProjectsCarousel />
      </Html>
    </group>
  );
}