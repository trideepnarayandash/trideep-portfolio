import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { gsap } from "gsap";
import * as THREE from "three";

export default function WorldCameraController({
  currentPage,
}) {
  const { camera } = useThree();

  useEffect(() => {
    if (currentPage === "home") return;

    let position;
    let target;

    switch (currentPage) {
      case "projects":
        position = new THREE.Vector3(0, 0.8, 6.5);
        target = new THREE.Vector3(0, -1.3, -15);
        break;

      default:
        return;
    }

    const lookTarget = new THREE.Vector3();
    camera.getWorldDirection(lookTarget);
    lookTarget.add(camera.position);

    gsap.to(camera.position, {
      x: position.x,
      y: position.y,
      z: position.z,
      duration: 1.3,
      ease: "power3.inOut",
    });

    gsap.to(lookTarget, {
      x: target.x,
      y: target.y,
      z: target.z,
      duration: 1.3,
      ease: "power3.inOut",

      onUpdate: () => {
        camera.lookAt(lookTarget);
      },
    });
  }, [currentPage]);

  return null;
}