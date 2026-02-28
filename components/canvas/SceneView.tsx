"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Preload } from "@react-three/drei";
import { Suspense } from "react";
import CameraRig from "./CameraRig";
import CoffeeAsset from "./CoffeeAsset";
import Particles from "./Particles";

export default function SceneView() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <Environment preset="sunset" />
          
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#E6D0BA" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#C28D66" />
          
          <CameraRig />
          <CoffeeAsset />
          <Particles count={100} />
          
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
