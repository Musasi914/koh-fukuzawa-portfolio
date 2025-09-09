"use client";

import { Canvas } from "@react-three/fiber";
import { Perf } from "r3f-perf";
import { Preload } from "@react-three/drei";
import SceneSwitcher from "./SceneSwitcher";

export default function PageCanvas() {
  return (
    <Canvas
      eventPrefix="client"
      // eventSource={document.body}
      // dpr={[1, 1.5]}
      dpr={1}
      gl={{ antialias: true }}
      className="touch-none overscroll-contain"
    >
      <Perf />
      <SceneSwitcher />
      <Preload all />
    </Canvas>
  );
}
