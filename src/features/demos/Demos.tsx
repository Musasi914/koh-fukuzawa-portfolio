"use client";

import { useStore } from "@/store/store";
import { useProgressBar } from "@/features/progressBar/hooks/useProgressBar";
import { PROGRESS_BAR_CONFIGS } from "@/features/progressBar/constants/progressBarConfigs";
import { useTitleAnimation } from "@/features/titleAnimation/hooks/useTitleAnimation";
import {
  TITLE_ANIMATION_CONFIGS,
  TITLE_ANIMATION_CONSTANTS,
} from "@/features/titleAnimation/constants/titleAnimationConfigs";
import { useRef, memo } from "react";
import { DemosHeader } from "./components/DemosHeader";
import { DemosList } from "./components/DemosList";
import { useDemosScrollAnimation } from "./hooks/useDemosScrollAnimation";

function Demos({ sceneNumber }: { sceneNumber: number }) {
  // ===== Zustand Store =====
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const setDemosProgress = useStore((state) => state.setDemosProgress);
  const setDemosScrollVelocity = useStore(
    (state) => state.setDemosScrollVelocity
  );

  // ===== カスタムフック =====
  const { updateProgressBar } = useProgressBar(PROGRESS_BAR_CONFIGS.DEMOS);

  // ===== Refs: セクション =====
  const demosRef = useRef<HTMLDivElement>(null);
  const hgroupRef = useRef<HTMLDivElement>(null);

  // ===== Refs: タイトル =====
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subTitleRef = useRef<HTMLParagraphElement>(null);
  const titleTextRef = useRef<HTMLParagraphElement>(null);

  // ===== Refs: デモ説明文 =====
  const demosDescriptionWrapperRef = useRef<HTMLDivElement>(null);
  const demosDescriptionRef = useRef<Map<number, HTMLElement> | null>(null);
  const demosDescriptionMarkerRef = useRef<Map<number, HTMLElement> | null>(
    null
  );

  // ===== アニメーション状態 =====
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const currentDescriptionNumber = useRef<number>(0);

  // ===== タイトルアニメーション管理 =====
  const {
    initializeTitleAnimation,
    updateTitleAnimation,
    cleanup: cleanupTitleAnimation,
  } = useTitleAnimation(
    TITLE_ANIMATION_CONFIGS.DEMOS,
    {
      titleRef: titleRef,
      titleTextRef: titleTextRef,
      subtitleRef: subTitleRef,
      hgroupRef: hgroupRef,
    },
    TITLE_ANIMATION_CONSTANTS.DEMOS
  );

  // ===== スクロールアニメーション管理 =====
  useDemosScrollAnimation({
    sceneNumber,
    setDemosProgress,
    setSceneProgress,
    setDemosScrollVelocity,
    updateProgressBar,
    initializeTitleAnimation,
    updateTitleAnimation,
    cleanupTitleAnimation,
    demosRef,
    hgroupRef,
    demosDescriptionWrapperRef,
    demosDescriptionRef,
    currentDescriptionNumber,
    scrollTimeoutRef,
  });

  return (
    <section
      ref={demosRef}
      aria-labelledby="demos-title"
      className="pb-80 md:pb-0 bg-background md:bg-transparent"
    >
      {/* タイトルセクション */}
      <DemosHeader
        hgroupRef={hgroupRef}
        subTitleRef={subTitleRef}
        titleRef={titleRef}
        titleTextRef={titleTextRef}
      />

      {/* デモリスト */}
      <DemosList
        demosDescriptionWrapperRef={demosDescriptionWrapperRef}
        demosDescriptionRef={demosDescriptionRef}
        demosDescriptionMarkerRef={demosDescriptionMarkerRef}
      />
    </section>
  );
}

// React.memoでコンポーネント全体をメモ化
export default memo(Demos);
