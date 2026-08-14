import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { gsap } from "gsap";
import * as THREE from "three";

import { OBJECTS } from "../data/navigation";

export default function CameraController({
  currentPage,
  focusedObject,
  onAnimationComplete,
}) {
  const { camera, controls } = useThree();

  const transitionTriggered = useRef(false);

  /* =====================================================
     HOME CAMERA POSITION
  ===================================================== */

  const HOME_POSITION = {
    x: 0,
    y: 0,
    z: 8,
  };

  const HOME_LOOK_AT = {
    x: 0,
    y: 0,
    z: 0,
  };


  /* =====================================================
     CAMERA CONTROL
  ===================================================== */

  useEffect(() => {

    /* ===================================================
       RETURN TO HOME
    =================================================== */

    if (currentPage === "home" && !focusedObject) {

      transitionTriggered.current = false;

      gsap.killTweensOf(camera.position);

      if (controls) {
        gsap.killTweensOf(controls.target);
      }

      const homePosition = new THREE.Vector3(
        HOME_POSITION.x,
        HOME_POSITION.y,
        HOME_POSITION.z
      );

      const homeLookAt = new THREE.Vector3(
        HOME_LOOK_AT.x,
        HOME_LOOK_AT.y,
        HOME_LOOK_AT.z
      );


      const tl = gsap.timeline({
        defaults: {
          duration: 1.2,
          ease: "power3.out",
        },
      });


      /* CAMERA POSITION */

      tl.to(
        camera.position,
        {
          x: homePosition.x,
          y: homePosition.y,
          z: homePosition.z,
        },
        0
      );


      /* ORBIT CONTROLS TARGET */

      if (controls) {
        tl.to(
          controls.target,
          {
            x: homeLookAt.x,
            y: homeLookAt.y,
            z: homeLookAt.z,

            onUpdate: () => {
              controls.update();
            },
          },
          0
        );
      }


      /* CAMERA LOOK */

      tl.call(() => {
        camera.lookAt(homeLookAt);

        if (controls) {
          controls.target.set(
            homeLookAt.x,
            homeLookAt.y,
            homeLookAt.z
          );

          controls.update();
        }
      });


      return () => {
        tl.kill();
      };
    }


    /* ===================================================
       NO FOCUSED OBJECT
    =================================================== */

    if (!focusedObject) return;


    /* ===================================================
       FOCUSED OBJECT
    =================================================== */

    const target = OBJECTS[focusedObject];

    if (!target) return;

    transitionTriggered.current = false;

    gsap.killTweensOf(camera.position);

    if (controls) {
      gsap.killTweensOf(controls.target);
    }


    /* CURRENT CAMERA LOOK */

    const lookTarget = new THREE.Vector3();

    camera.getWorldDirection(lookTarget);

    lookTarget.add(camera.position);


    /* TARGET LOOK */

    const targetLook = new THREE.Vector3(
      ...target.lookAt
    );


    /* ===================================================
       ANIMATION
    =================================================== */

    const tl = gsap.timeline({

      defaults: {
        duration: 1.6,
        ease: "power3.inOut",
      },

      onComplete: () => {

        if (transitionTriggered.current) return;

        transitionTriggered.current = true;

        onAnimationComplete?.(target.page);
      },
    });


    /* CAMERA POSITION */

    tl.to(
      camera.position,
      {
        x: target.cameraPosition[0],
        y: target.cameraPosition[1],
        z: target.cameraPosition[2],
      },
      0
    );


    /* CAMERA LOOK */

    tl.to(
      lookTarget,
      {
        x: targetLook.x,
        y: targetLook.y,
        z: targetLook.z,

        onUpdate: () => {
          camera.lookAt(lookTarget);
        },
      },
      0
    );


    return () => {
      tl.kill();
    };

  }, [
    currentPage,
    focusedObject,
    camera,
    controls,
    onAnimationComplete,
  ]);


  return null;
}