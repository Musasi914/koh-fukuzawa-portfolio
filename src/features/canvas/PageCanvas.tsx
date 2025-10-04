"use client";

import { Canvas } from "@react-three/fiber";
import SceneSwitcher from "./SceneSwitcher";
import { memo, useEffect, useState } from "react";
import PostProcessing from "./PostProcessing";

function PageCanvas() {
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
      className="touch-none overscroll-contain select-none"
    >
      <PostProcessing />
      <SceneSwitcher />
    </Canvas>
  );
}

export default memo(PageCanvas);
