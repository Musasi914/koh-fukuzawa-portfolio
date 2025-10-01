"use client";

import { useStore } from "@/store/store";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { memo, useRef } from "react";
import { useProgressBar } from "@/features/progressBar/hooks/useProgressBar";
import { PROGRESS_BAR_CONFIGS } from "@/features/progressBar/constants/progressBarConfigs";
import { useTitleAnimation } from "@/features/titleAnimation/hooks/useTitleAnimation";
import { TITLE_ANIMATION_CONFIGS } from "@/features/titleAnimation/constants/titleAnimationConfigs";
import { HeroFirst } from "./components/HeroFirst";
import { Hero1Section } from "./components/Hero1Section";
import { Hero2Section } from "./components/Hero2Section";
import { Hero3Section } from "./components/Hero3Section";
import { useHeroLoadingAnimation } from "./hooks/useHeroLoadingAnimation";
import { useHeroScrollAnimation } from "./hooks/useHeroScrollAnimation";
import { LinearBlock } from "@/components/LinearBlock";

gsap.registerPlugin(ScrollTrigger, SplitText);

function Hero({ sceneNumber }: { sceneNumber: number }) {
  // ===== Zustand Store =====
  const setHeroProgress = useStore((state) => state.setHeroProgress);
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const isPageLoading = useStore((state) => state.isPageLoading);

  // ===== カスタムフック =====
  const { updateProgressBar } = useProgressBar(PROGRESS_BAR_CONFIGS.HERO);

  // ===== Refs: セクション =====
  const heroRef = useRef<HTMLDivElement>(null);
  const hero1Ref = useRef<HTMLDivElement>(null);
  const hero2Ref = useRef<HTMLElement>(null);
  const hero2_1Ref = useRef<HTMLElement>(null);
  const hero2_2Ref = useRef<HTMLElement>(null);
  const hero2_3Ref = useRef<HTMLDivElement>(null);
  const hero3Ref = useRef<HTMLDivElement>(null);
  const spHeroRef = useRef<HTMLDivElement>(null);

  // ===== Refs: ヒーローセクション最初 =====
  const heroTitleWrapperRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);

  // ===== Refs: Hero1 =====
  const hero1TitleRef = useRef<HTMLHeadingElement>(null);
  const hero1SubTitleRef = useRef<HTMLParagraphElement>(null);
  const hero1TextRef = useRef<HTMLParagraphElement>(null);

  // ===== Refs: Hero3 =====
  const hero3TextRef = useRef<Map<number, HTMLSpanElement> | null>(null);

  // ===== Refs: ローディングアニメーション =====
  const pageLoadingAnimationRefs = useRef<Map<number, HTMLSpanElement> | null>(
    null
  );

  // ===== Hero1タイトルアニメーション管理 =====
  const { initializeTitleAnimation, updateTitleAnimation, cleanup } =
    useTitleAnimation(TITLE_ANIMATION_CONFIGS.HERO, {
      titleRef: hero1TitleRef,
      titleTextRef: hero1TextRef,
      subtitleRef: hero1SubTitleRef,
    });

  // ===== ローディング完了アニメーション =====
  useHeroLoadingAnimation({
    isPageLoading,
    heroTitleRef,
    pageLoadingAnimationRefs,
  });

  // ===== スクロールアニメーション =====
  useHeroScrollAnimation({
    sceneNumber,
    setHeroProgress,
    setSceneProgress,
    updateProgressBar,
    initializeHero1TitleAnimation: initializeTitleAnimation,
    updateHero1TitleAnimation: updateTitleAnimation,
    cleanupHero1TitleAnimation: cleanup,
    heroRef,
    spHeroRef,
    heroTitleWrapperRef,
    heroTitleRef,
    heroTextRef,
    hero1Ref,
    hero2Ref,
    hero2_1Ref,
    hero2_2Ref,
    hero2_3Ref,
    hero3Ref,
    hero3TextRef,
  });

  return (
    <div id="hero" className="relative" ref={heroRef}>
      {/* hero最初 */}
      <HeroFirst
        heroTitleWrapperRef={heroTitleWrapperRef}
        heroTitleRef={heroTitleRef}
        heroTextRef={heroTextRef}
        pageLoadingAnimationRefs={pageLoadingAnimationRefs}
      />

      <div ref={spHeroRef} className="md:hidden h-[300vh] grid content-end">
        <LinearBlock />
      </div>

      <section aria-labelledby="hero-title">
        {/* hero1 */}
        <Hero1Section
          hero1Ref={hero1Ref}
          hero1TitleRef={hero1TitleRef}
          hero1SubTitleRef={hero1SubTitleRef}
          hero1TextRef={hero1TextRef}
        />

        {/* hero-2 */}
        <Hero2Section
          hero2Ref={hero2Ref}
          hero2_1Ref={hero2_1Ref}
          hero2_2Ref={hero2_2Ref}
          hero2_3Ref={hero2_3Ref}
        />

        {/* hero-3 */}
        <Hero3Section hero3Ref={hero3Ref} hero3TextRef={hero3TextRef} />
      </section>
    </div>
  );
}

export default memo(Hero);
