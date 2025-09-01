"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Perf } from "r3f-perf";
import { Preload } from "@react-three/drei";
import SceneSwitcher from "./SceneSwitcher";

export default function PageCanvas() {
  return (
    <Suspense fallback={null}>
      <Canvas
        // eventPrefix="client"
        // eventSource={document.body}
        dpr={1}
        gl={{ antialias: true }}
      >
        {/* <Perf /> */}
        <SceneSwitcher />
        <Preload all />
      </Canvas>
    </Suspense>
  );
}
