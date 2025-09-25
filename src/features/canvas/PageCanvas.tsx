"use client";

import { Canvas } from "@react-three/fiber";
import { Perf } from "r3f-perf";
import { Preload } from "@react-three/drei";
import SceneSwitcher from "./SceneSwitcher";
import { Suspense, useEffect, useState } from "react";
import PostProcessing from "./PostProcessing";

export default function PageCanvas() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null; // または適切なローディング状態
  }

  return (
    <Canvas
      eventPrefix="client"
      eventSource={document.body}
      dpr={1}
      gl={{ antialias: true }}
      className="touch-none overscroll-contain"
    >
      {/* <Perf /> */}
      <PostProcessing />
      <SceneSwitcher />
      <Preload all />
    </Canvas>
  );
}
