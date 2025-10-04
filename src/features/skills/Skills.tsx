"use client";

import { useParticleStore, useStore } from "@/store/store";
import { LinearBlock } from "@/components/LinearBlock";
import { useProgressBar } from "@/features/progressBar/hooks/useProgressBar";
import { PROGRESS_BAR_CONFIGS } from "@/features/progressBar/constants/progressBarConfigs";
import { useTitleAnimation } from "@/features/titleAnimation/hooks/useTitleAnimation";
import {
  TITLE_ANIMATION_CONFIGS,
  TITLE_ANIMATION_CONSTANTS,
} from "@/features/titleAnimation/constants/titleAnimationConfigs";
import { memo, useRef } from "react";
import { SkillsHeader } from "./components/SkillsHeader";
import { SkillsList } from "./components/SkillsList";
import { SkillsDescriptionCard } from "./components/SkillsDescriptionCard";
import { useSkillsScrollAnimation } from "./hooks/useSkillsScrollAnimation";
import Image from "next/image";

function Skills({ sceneNumber }: { sceneNumber: number }) {
  // ===== Zustand Store =====
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const setSkillsProgress = useStore((state) => state.setSkillsProgress);
  const setHoveringSkill = useStore((state) => state.setHoveringSkill);
  const setFocusingSkill = useStore((state) => state.setFocusingSkill);
  const focusingSkill = useStore((state) => state.focusingSkill);
  const startProgress = useParticleStore((state) => state.startProgress);

  // ===== カスタムフック =====
  const { updateProgressBar } = useProgressBar(PROGRESS_BAR_CONFIGS.SKILLS);

  // ===== Refs: セクション =====
  const skillsRef = useRef<HTMLDivElement>(null);
  const hgroupRef = useRef<HTMLDivElement>(null);
  const skillsIntroduceWrapperRef = useRef<HTMLDivElement>(null);
  const spSkillsRef = useRef<HTMLDivElement>(null);
  const spSkillsThumbRef = useRef<HTMLImageElement>(null);

  // ===== Refs: タイトル =====
  const skillsTitleRef = useRef<HTMLHeadingElement>(null);
  const skillsSubTitleRef = useRef<HTMLParagraphElement>(null);
  const titleTextRef = useRef<HTMLParagraphElement>(null);

  // ===== Refs: スキルリスト =====
  const skillsListRef = useRef<HTMLUListElement>(null);
  const skillsListItemRef = useRef<Map<number, HTMLButtonElement> | null>(null);

  // ===== Refs: 紹介文 =====
  const skillsIntroduceRef = useRef<Map<number, HTMLElement> | null>(null);
  const skillsDescriptionRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // ===== アニメーション状態 =====
  const currentSkill = useRef<number | null>(null);
  const isAnimating = useRef(false);

  // ===== タイトルアニメーション管理 =====
  const {
    initializeTitleAnimation,
    updateTitleAnimation,
    cleanup: cleanupTitleAnimation,
  } = useTitleAnimation(
    TITLE_ANIMATION_CONFIGS.SKILLS,
    {
      titleRef: skillsTitleRef,
      titleTextRef: titleTextRef,
      subtitleRef: skillsSubTitleRef,
      hgroupRef: hgroupRef,
    },
    TITLE_ANIMATION_CONSTANTS.SKILLS
  );

  // ===== スクロールアニメーション管理 =====
  useSkillsScrollAnimation({
    sceneNumber,
    setSkillsProgress,
    setSceneProgress,
    setFocusingSkill,
    startProgress,
    updateProgressBar,
    initializeTitleAnimation,
    updateTitleAnimation,
    cleanupTitleAnimation,
    skillsRef,
    spSkillsRef,
    spSkillsThumbRef,
    skillsListRef,
    skillsListItemRef,
    skillsIntroduceWrapperRef,
    skillsIntroduceRef,
    skillsDescriptionRef,
    closeButtonRef,
    currentSkill,
    isAnimating,
  });

  return (
    <section ref={skillsRef} aria-labelledby="skills-title">
      {/* タイトルセクション */}
      <SkillsHeader
        hgroupRef={hgroupRef}
        skillsSubTitleRef={skillsSubTitleRef}
        skillsTitleRef={skillsTitleRef}
        titleTextRef={titleTextRef}
      />

      {/* SP版のスペーサー */}
      <div
        ref={spSkillsRef}
        className="relative h-screen md:hidden grid content-between"
      >
        <LinearBlock className="relative z-10 top-0 w-full rotate-180"></LinearBlock>
        <div className="absolute z-0 top-0 w-full h-full grid place-items-center contain-paint">
          <Image
            ref={spSkillsThumbRef}
            src="/skills/sp/skill-thumb.webp"
            alt=""
            width={768}
            height={1000}
            className="h-full block object-cover"
          />
        </div>
        <LinearBlock className="relative z-10 bottom-0 w-full" />
      </div>

      {/* スキル紹介セクション */}
      <div
        ref={skillsIntroduceWrapperRef}
        className="md:h-[700vh] pt-40 md:pt-0 relative contain-paint bg-background md:bg-transparent"
      >
        <div className="md:sticky top-0 md:h-screen wrapper md:grid grid-cols-12 py-8">
          {/* スキルリスト（PC版のみ） */}
          <SkillsList
            skillsListRef={skillsListRef}
            skillsListItemRef={skillsListItemRef}
            focusingSkill={focusingSkill}
            setHoveringSkill={setHoveringSkill}
          />

          {/* 説明カード */}
          <SkillsDescriptionCard
            skillsDescriptionRef={skillsDescriptionRef}
            closeButtonRef={closeButtonRef}
            skillsIntroduceRef={skillsIntroduceRef}
            skillsListItemRef={skillsListItemRef}
            isAnimating={isAnimating}
            setHoveringSkill={setHoveringSkill}
          />
        </div>
      </div>
    </section>
  );
}

export default memo(Skills);
