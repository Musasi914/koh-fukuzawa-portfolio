"use client";

import { Canvas } from "@react-three/fiber";
import SceneSwitcher from "./SceneSwitcher";
import { memo, useEffect, useState } from "react";
import PostProcessing from "./PostProcessing";
import { useStore } from "@/store/store";

function PageCanvas() {
  const [isClient, setIsClient] = useState(false);
  const isMobile = useStore((state) => state.isMobile);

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
      dpr={isMobile ? 0.8 : 1}
      className="touch-none overscroll-contain select-none"
      gl={{ powerPreference: isMobile ? "low-power" : "high-performance" }}
    >
      <PostProcessing />
      <SceneSwitcher />
    </Canvas>
  );
}

export default memo(PageCanvas);
