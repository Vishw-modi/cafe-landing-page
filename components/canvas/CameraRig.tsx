"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

export const scrollState = {
  progress: 0,
};

export default function CameraRig() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          scrollState.progress = self.progress;
        },
      });
    });
    return () => ctx.revert();
  }, []);

  useFrame((state, delta) => {
    // Smoothly damp the progress to prevent jitter
    const currentProg = scrollState.progress;
    
    // Camera Animation Path
    // 0: Look at center, y=0, z=6
    // 0.33 (hero to beans): move close, z=3, y=-1, rotate slightly
    // 0.66 (beans to brew): move up, z=4, y=1
    // 1.0 (ambiance): pull back gently
    
    let targetZ = 6;
    let targetY = 0;
    let targetX = 0;
    
    if (currentProg < 0.33) {
      const p = currentProg / 0.33;
      targetZ = THREE.MathUtils.lerp(6, 4, p);
      targetY = THREE.MathUtils.lerp(0, -1.5, p);
      targetX = THREE.MathUtils.lerp(0, -1, p);
    } else if (currentProg < 0.66) {
      const p = (currentProg - 0.33) / 0.33;
      targetZ = THREE.MathUtils.lerp(4, 5, p);
      targetY = THREE.MathUtils.lerp(-1.5, 1, p);
      targetX = THREE.MathUtils.lerp(-1, 1, p);
    } else {
      const p = (currentProg - 0.66) / 0.34;
      targetZ = THREE.MathUtils.lerp(5, 7, p);
      targetY = THREE.MathUtils.lerp(1, 0, p);
      targetX = THREE.MathUtils.lerp(1, 0, p);
    }
    
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetZ, 3, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY, 3, delta);
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX, 3, delta);
    
    // Look at slightly shifts based on mouse? For ultra premium we could add minor parallax to mouse.
    const pointer = state.pointer;
    const lookTargetX = THREE.MathUtils.lerp(0, pointer.x * 0.5, 0.1);
    const lookTargetY = THREE.MathUtils.lerp(0, pointer.y * 0.5, 0.1);
    
    state.camera.lookAt(lookTargetX, lookTargetY, 0);
  });

  return null;
}
