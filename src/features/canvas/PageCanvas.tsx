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
    console.log(
      "%cシーンが無意味に見えましたか？冒頭のパーティクルは「エンジニアを志す人々」を、「穴」は学習や試行錯誤の道のりを表しています。\n暗く奥深い空間を抜け、知識を積み重ね、家（制作環境）で成果を形にする。そして新しい都市-人のためのWeb制作へ。\nという、学びから現実世界へ踏み出す物語を考えて作りました。",
      "margin:8px;"
    );
    console.log(
      "%cこのサイトは3D表現を使いつつ、実はアクセシビリティやパフォーマンスにもこだわっています。\nフォーカストラップ、キーボード操作、セマンティックHTML…全部、静かに動いています。\nLighthouseやPageSpeed Insightsの結果も、そこそこ悪くないはずです。\nでも個人的には、Performanceタブの数値のほうが本質だと思っています。あなたはどう思いますか？",
      "margin:8px;"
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
