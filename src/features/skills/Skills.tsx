"use client";

import { useParticleStore, useStore } from "@/store/store";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import { useGSAP } from "@gsap/react";
import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { memo, Suspense, useMemo, useRef } from "react";
import ParticleScene from "./components/ParticleScene";
import SkillSection from "./components/SkillSection";
import { SplitText } from "gsap/SplitText";
import { SKILL_NAMES, SKILL_LIST, SkillName } from "./constants/skills";
import { SKILL_SECTIONS } from "./constants/skillSections";
import { createRefCallback, getMap } from "@/utils/mapRefs";
import { useProgressBar } from "@/features/progressBar/hooks/useProgressBar";
import { PROGRESS_BAR_CONFIGS } from "@/features/progressBar/constants/progressBarConfigs";
import { useTitleAnimation } from "@/features/titleAnimation/hooks/useTitleAnimation";
import {
  TITLE_ANIMATION_CONFIGS,
  TITLE_ANIMATION_CONSTANTS,
} from "@/features/titleAnimation/constants/titleAnimationConfigs";

const MemolizedParticleScene = memo(ParticleScene);

function Skills({ sceneNumber }: { sceneNumber: number }) {
  // base
  const skillsRef = useRef<HTMLDivElement>(null);
  const temp = useRef(0);
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const setSkillsProgress = useStore((state) => state.setSkillsProgress);

  // プログレスバー管理
  const { updateProgressBar } = useProgressBar(PROGRESS_BAR_CONFIGS.SKILLS);

  // list
  const skillsListRef = useRef<HTMLUListElement>(null);
  const skillsListItemRef = useRef<Map<number, HTMLButtonElement> | null>(null);

  // 紹介文の一つ一つ
  const skillsIntroduceRef = useRef<Map<number, HTMLElement> | null>(null);
  const currentSkill = useRef<number | null>(null);

  // 紹介文全体
  const skillsDescriptionRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const setHoveringSkill = useStore((state) => state.setHoveringSkill);
  const setFocusingSkill = useStore((state) => state.setFocusingSkill);
  const focusingSkill = useStore((state) => state.focusingSkill);

  // title
  const skillsTitleRef = useRef<HTMLHeadingElement>(null);
  const skillsSubTitleRef = useRef<HTMLParagraphElement>(null);
  const titleTextRef = useRef<HTMLParagraphElement>(null);
  const hgroupRef = useRef<HTMLDivElement>(null);

  // タイトルアニメーション管理
  const { initializeTitleAnimation, updateTitleAnimation, cleanup } =
    useTitleAnimation(
      TITLE_ANIMATION_CONFIGS.SKILLS,
      {
        titleRef: skillsTitleRef,
        titleTextRef: titleTextRef,
        subtitleRef: skillsSubTitleRef,
        hgroupRef: hgroupRef,
      },
      TITLE_ANIMATION_CONSTANTS.SKILLS
    );

  // アニメーション中かどうか
  const isAnimating = useRef(false);

  // 紹介文パーティクル
  const startProgress = useParticleStore((state) => state.startProgress);

  // アニメーション進行度の定数をメモ化
  const ANIMATION_CONSTANTS = useMemo(
    () =>
      ({
        // List animation
        LIST_START: 0.51,
        LIST_END: 0.56,
        COVER_START: 0.9,
        COVER_END: 0.8,

        // Scene progress
        SCENE_START: 0.8,
        SCENE_END: 1,
      } as const),
    []
  );

  useGSAP((_, contextSafe) => {
    if (!contextSafe) return;

    // 初期化
    gsap.set(skillsDescriptionRef.current, {
      autoAlpha: 0,
    });

    // タイトルアニメーションの初期化
    initializeTitleAnimation();

    // 説明テキストアニメーション
    const toggleDescription = contextSafe((isOpen: boolean) => {
      gsap.to(skillsDescriptionRef.current, {
        autoAlpha: isOpen ? 1 : 0,
      });
    });

    // 説明テキスト閉じるボタンクリックイベント
    const onClickCloseButton = contextSafe(() => {
      toggleDescription(false);
      const currentElement = skillsIntroduceRef.current?.get(
        currentSkill.current!
      );
      if (currentElement) {
        gsap.set(currentElement.querySelector(".mask-left-to-right"), {
          "--progress": 0,
        });
        gsap.set(currentElement, {
          "--progress": 0,
        });
      }
      setFocusingSkill(null);
      currentSkill.current = null;
    });

    closeButtonRef.current?.addEventListener("click", onClickCloseButton);

    // リストクリックイベント
    const onClickSkillsList = contextSafe((number: number) => {
      if (currentSkill.current === number || isAnimating.current) return;
      isAnimating.current = true;
      startProgress(number + 1);
      setFocusingSkill(SKILL_NAMES[number] || null);

      toggleDescription(true);

      // スキルのテキスト アニメーション
      // 消えるテキスト
      if (currentSkill.current !== null) {
        const currentElement = skillsIntroduceRef.current?.get(
          currentSkill.current
        );
        if (currentElement) {
          gsap.to(currentElement, {
            "--progress": 1,
            onComplete: () => {
              skillsIntroduceRef.current?.forEach((el, index) => {
                if (index === number) return;
                gsap.set(el, {
                  "--progress": 0,
                  zIndex: -1,
                });
              });
            },
          });
        }
      }

      // zIndex
      const targetElement = skillsIntroduceRef.current?.get(number);
      if (targetElement) {
        gsap.set(targetElement, {
          zIndex: 1,
        });

        // 出るテキスト
        gsap.to(targetElement.querySelector(".mask-left-to-right"), {
          "--progress": 1,
          onComplete: () => {
            skillsIntroduceRef.current?.forEach((el, index) => {
              if (index === number) return;
              gsap.set(el.querySelector(".mask-left-to-right"), {
                "--progress": 0,
              });
            });
            currentSkill.current = number;
            isAnimating.current = false;
          },
        });
      }
    });

    getMap(skillsListItemRef).forEach((el, index) => {
      el.addEventListener("click", () => onClickSkillsList(index));
    });

    ScrollTrigger.create({
      trigger: skillsRef.current,
      start: "top bottom",
      end: "bottom top",
      fastScrollEnd: true,
      preventOverlaps: true,
      onUpdate: ({ progress }) => {
        setSkillsProgress(progress);

        // プログレスバー更新
        updateProgressBar(progress);

        // リストクリック可能範囲外で閉じる発火
        if (
          (progress < PROGRESS_BAR_CONFIGS.SKILLS.foregroundStart &&
            currentSkill.current !== null) ||
          (progress > PROGRESS_BAR_CONFIGS.SKILLS.foregroundEnd &&
            currentSkill.current !== null)
        ) {
          onClickCloseButton();
        }

        // タイトルアニメーション更新
        updateTitleAnimation(progress);

        // list
        const skillsListProgress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.LIST_START,
          ANIMATION_CONSTANTS.LIST_END
        );

        // ラストfeed out
        const coverProgress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.COVER_START,
          ANIMATION_CONSTANTS.COVER_END
        );
        gsap.set(skillsListRef.current, {
          "--progress": Math.min(coverProgress, skillsListProgress),
        });

        // SceneProgress更新 ここを変える場合EffectComposerにも変更が必要
        const skillsProgress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.SCENE_START,
          ANIMATION_CONSTANTS.SCENE_END
        );
        if (skillsProgress !== temp.current) {
          setSceneProgress(skillsProgress + sceneNumber);
        }
        temp.current = skillsProgress;
      },
    });

    return () => {
      getMap(skillsListItemRef).forEach((el, index) => {
        el.removeEventListener("click", () => onClickSkillsList(index));
      });

      closeButtonRef.current?.removeEventListener("click", onClickCloseButton);

      cleanup();
    };
  }, []);
  return (
    <section ref={skillsRef} aria-labelledby="skills-title">
      <div
        id="skills"
        ref={hgroupRef}
        className="h-[500vh] relative contain-paint mask-feed-to-right"
      >
        <div className="sticky top-0 h-screen wrapper grid content-center py-8 justify-center">
          <hgroup className="relative">
            <h2
              ref={skillsSubTitleRef}
              className="absolute top-48 right-0 font-bold text-4xl flex items-center gap-2"
              id="skills-title"
            >
              <span className="inline-block w-8 h-1 bg-foreground"></span>
              スキル等紹介
            </h2>
            <div
              role="text"
              ref={skillsTitleRef}
              className="font-serif text-8xl-en tracking-tight flex flex-col"
            >
              <span>Introduce</span>
              <span>
                <span className="italic text-accent">Skills</span>
                <span className="relative top-3">&#43;</span>&alpha;
              </span>
              <span>through model</span>
            </div>
          </hgroup>
          <p role="text" ref={titleTextRef} className="col-span-full mt-8">
            勉強や趣味について紹介します。
            <br />
            モデルやパーティクルの動きなど、表現の一端を楽しんでいただければ幸いです。
          </p>
        </div>
      </div>

      <div className="h-[700vh] relative contain-paint">
        <div className="sticky top-0 h-screen wrapper grid grid-cols-12 py-8">
          <ul
            ref={skillsListRef}
            className="relative w-max self-end text-4xl mb-2 font-bold mask-left-to-right"
          >
            <li
              className={`flex items-center font-serif ${
                focusingSkill === null ? "font-serif italic text-accent" : ""
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
              >
                <path d="M15 11a1 1 0 0 0 1 1h2.939a1 1 0 0 1 .75 1.811l-6.835 6.836a1.207 1.207 0 0 1-1.707 0L4.31 13.81a1 1 0 0 1 .75-1.811H8a1 1 0 0 0 1-1V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1z" />
              </svg>
              <span>Click</span>
            </li>
            {SKILL_LIST.map((skillItem, index) => (
              <li key={index}>
                <button
                  ref={createRefCallback(skillsListItemRef, index)}
                  onMouseEnter={() => setHoveringSkill(skillItem.tag)}
                  onMouseLeave={() => setHoveringSkill(null)}
                  className={`cursor-pointer block w-full text-left hover:font-serif transition-colors hover:italic ${
                    focusingSkill === skillItem.tag
                      ? "font-serif italic text-accent"
                      : ""
                  }`}
                >
                  {skillItem.itemName}
                </button>
              </li>
            ))}
          </ul>

          <div className="col-span-4 col-start-9 self-end">
            {/* カード */}
            <div
              ref={skillsDescriptionRef}
              className="bg-background/40 backdrop-blur-2xl relative border border-textgray p-8 pb-2 rounded-2xl"
            >
              {/* 閉じるボタン */}
              <div className="absolute top-4 right-4 z-10">
                <button
                  ref={closeButtonRef}
                  className="grid w-full text-center p-4 cursor-pointer justify-end group/close"
                  aria-label="紹介文を閉じる"
                >
                  <span className="col-span-full row-span-full w-12 h-[0.5px] bg-textgray group-hover/close:bg-foreground transition-colors duration-300 rotate-15"></span>
                  <span className="col-span-full row-span-full w-12 h-[0.5px] bg-textgray group-hover/close:bg-foreground transition-colors duration-300 -rotate-15"></span>
                </button>
              </div>

              {/* パーティクル */}
              <div className="w-full overflow-hidden cursor-grab">
                <Canvas camera={{ fov: 60 }} dpr={1}>
                  <Suspense>
                    <MemolizedParticleScene />
                  </Suspense>
                </Canvas>
              </div>

              {/* 紹介文 */}
              <div className="relative grid">
                {SKILL_SECTIONS.map((sectionData) => (
                  <SkillSection
                    key={sectionData.id}
                    data={sectionData}
                    skillsIntroduceRef={skillsIntroduceRef}
                    onNavigationClick={(index) =>
                      skillsListItemRef.current?.get(index)?.click()
                    }
                    onPageNationHover={(skill: SkillName | null) =>
                      setHoveringSkill(skill)
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Skills);
