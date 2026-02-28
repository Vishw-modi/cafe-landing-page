"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { scrollState } from "./CameraRig";

export default function CoffeeAsset() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      // Base rotation linked to GSAP scroll progress
      const scrollRotY = scrollState.progress * Math.PI * 4;
      const scrollRotX = scrollState.progress * Math.PI * 2;
      
      const targetY = scrollRotY + state.clock.elapsedTime * 0.2;
      const targetX = scrollRotX;

      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetY, 4, delta);
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetX, 4, delta);
    }
  });

  return (
    <Float 
      speed={2} 
      rotationIntensity={0.5} 
      floatIntensity={1}
      floatingRange={[-0.2, 0.2]}
    >
      <group ref={groupRef}>
        {/* Abstract Stylized Coffee Bean */}
        <mesh castShadow receiveShadow scale={[1, 1.4, 0.8]}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshPhysicalMaterial 
            color="#26130C" 
            emissive="#1A0D08"
            roughness={0.2} 
            metalness={0.1}
            clearcoat={0.6}
            clearcoatRoughness={0.2}
          />
        </mesh>
        
        {/* The Crease */}
        <mesh position={[0, 0, 0.72]} scale={[0.1, 1.4, 0.2]}>
          <capsuleGeometry args={[1, 1, 16, 32]} />
          <meshStandardMaterial color="#0A0503" roughness={0.9} />
        </mesh>
      </group>
    </Float>
  );
}
