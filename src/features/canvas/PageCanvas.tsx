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
    console.log(
      "%cこんにちは、観察眼の鋭いあなたへ🕵️‍♂️",
      "color:#ff631a;background:#000;padding:4px 8px;font-family:monospace;margin:8px;"
    );
    console.log("%c見えないところまで見てくれて、ありがとう👀", "margin:8px;");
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
      gl={{ powerPreference: isMobile ? "low-power" : "high-performance" }}
    >
      <PostProcessing />
      <SceneSwitcher />
    </Canvas>
  );
}

export default memo(PageCanvas);
