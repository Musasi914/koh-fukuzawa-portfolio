"use client";

import { useStore } from "@/store/store";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { memo, useRef } from "react";
import { useProgressBar } from "@/features/progressBar/hooks/useProgressBar";
import { PROGRESS_BAR_CONFIGS } from "@/features/progressBar/constants/progressBarConfigs";
import { useTitleAnimation } from "@/features/titleAnimation/hooks/useTitleAnimation";
import {
  TITLE_ANIMATION_CONFIGS,
  TITLE_ANIMATION_CONSTANTS,
} from "@/features/titleAnimation/constants/titleAnimationConfigs";
import { LinearBlock } from "@/components/LinearBlock";
import { AboutHeader } from "./components/AboutHeader";
import { AboutMainContent } from "./components/AboutMainContent";
import { AboutSections } from "./components/AboutSections";
import { useAboutScrollAnimation } from "./hooks/useAboutScrollAnimation";

gsap.registerPlugin(ScrollTrigger);

function About({ sceneNumber }: { sceneNumber: number }) {
  // ===== Zustand Store =====
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const setAboutProgress = useStore((state) => state.setAboutProgress);

  // ===== カスタムフック =====
  const { updateProgressBar } = useProgressBar(PROGRESS_BAR_CONFIGS.ABOUT);

  // ===== Refs: セクション =====
  const aboutRef = useRef<HTMLDivElement>(null);
  const spAboutRef = useRef<HTMLDivElement>(null);
  const aboutFeedRef = useRef<HTMLDivElement>(null);

  // ===== Refs: ヘッダー =====
  const aboutTitleRef = useRef<HTMLHeadingElement>(null);
  const aboutTextRef = useRef<HTMLParagraphElement>(null);
  const aboutSubTitleRef = useRef<HTMLParagraphElement>(null);
  const aboutHgroupRef = useRef<HTMLDivElement>(null);

  // ===== Refs: メインコンテンツ =====
  const mainText1Ref = useRef<HTMLParagraphElement>(null);
  const mainText2Ref = useRef<HTMLParagraphElement>(null);
  const mainText3Ref = useRef<HTMLParagraphElement>(null);

  // ===== Refs: サブセクション =====
  const about1ShowRef = useRef<HTMLDivElement>(null);
  const about1FeedRef = useRef<HTMLDivElement>(null);
  const about2ShowRef = useRef<HTMLDivElement>(null);
  const about2FeedRef = useRef<HTMLDivElement>(null);
  const about3Ref = useRef<HTMLDivElement>(null);
  const about4Ref = useRef<HTMLDivElement>(null);

  // ===== タイトルアニメーション管理 =====
  const { initializeTitleAnimation, updateTitleAnimation, cleanup } =
    useTitleAnimation(
      TITLE_ANIMATION_CONFIGS.ABOUT,
      {
        titleRef: aboutTitleRef,
        titleTextRef: aboutTextRef,
        subtitleRef: aboutSubTitleRef,
        hgroupRef: aboutHgroupRef,
      },
      TITLE_ANIMATION_CONSTANTS.ABOUT
    );

  // ===== スクロールアニメーション =====
  useAboutScrollAnimation({
    sceneNumber,
    setAboutProgress,
    setSceneProgress,
    updateProgressBar,
    initializeTitleAnimation,
    updateTitleAnimation,
    cleanupTitleAnimation: cleanup,
    aboutRef,
    spAboutRef,
    aboutFeedRef,
    mainText1Ref,
    mainText2Ref,
    mainText3Ref,
    about1ShowRef,
    about1FeedRef,
    about2ShowRef,
    about2FeedRef,
    about3Ref,
    about4Ref,
    aboutTitleRef,
    aboutTextRef,
    aboutSubTitleRef,
    aboutHgroupRef,
  });

  return (
    <section ref={aboutRef} aria-labelledby="about-title" className="relative">
      {/* ヘッダー */}
      <AboutHeader
        aboutHgroupRef={aboutHgroupRef}
        aboutSubTitleRef={aboutSubTitleRef}
        aboutTitleRef={aboutTitleRef}
        aboutTextRef={aboutTextRef}
      />

      {/* モバイル用スペーサー */}
      <div
        ref={spAboutRef}
        className="md:hidden h-[400vh] grid content-between"
      >
        <LinearBlock className="rotate-180" />
        <LinearBlock />
      </div>

      {/* メインコンテンツ */}
      <section className="md:h-[1000vh] relative contain-paint bg-background md:bg-transparent">
        <div
          ref={aboutFeedRef}
          className="md:sticky top-0 md:h-screen wrapper grid-wrapper space-y-60 md:space-y-0"
        >
          <AboutMainContent
            mainText1Ref={mainText1Ref}
            mainText2Ref={mainText2Ref}
            mainText3Ref={mainText3Ref}
          />
          <AboutSections
            about1ShowRef={about1ShowRef}
            about1FeedRef={about1FeedRef}
            about2ShowRef={about2ShowRef}
            about2FeedRef={about2FeedRef}
            about3Ref={about3Ref}
            about4Ref={about4Ref}
          />
        </div>
      </section>
    </section>
  );
}

export default memo(About);
