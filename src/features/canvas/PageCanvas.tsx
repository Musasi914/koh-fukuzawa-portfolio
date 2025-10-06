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
      "color:#ff631a;background:#000;padding:4px 8px;font-family:monospace;"
    );
    console.log(
      "このサイトは3D表現を使いつつ、実はアクセシビリティやパフォーマンスにもこだわって作りました。\nフォーカストラップ、キーボード操作、セマンティックHTML…全部、静かに動いています。\nLighthouseやPageSpeed Insightsの結果も、そこそこ悪くないはずです。\nでも個人的には、Performanceタブの数値のほうが本質だと思っています。あなたはどう思いますか？"
    );
    console.log("見えないところまで見てくれて、ありがとう👀");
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
