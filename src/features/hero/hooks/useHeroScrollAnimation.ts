import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject, useRef } from "react";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import { getMap } from "@/utils/mapRefs";
import {
  ANIMATION_CONSTANTS,
  ANIMATION_VALUES,
} from "../constants/heroAnimationConstants";

type UseHeroScrollAnimationProps = {
  sceneNumber: number;
  setHeroProgress: (progress: number) => void;
  setSceneProgress: (progress: number) => void;
  updateProgressBar: (progress: number) => void;
  initializeHero1TitleAnimation: () => void;
  updateHero1TitleAnimation: (progress: number) => void;
  cleanupHero1TitleAnimation: () => void;
  heroRef: RefObject<HTMLDivElement | null>;
  spHeroRef: RefObject<HTMLDivElement | null>;
  heroTitleWrapperRef: RefObject<HTMLDivElement | null>;
  heroTitleRef: RefObject<HTMLHeadingElement | null>;
  heroTextRef: RefObject<HTMLDivElement | null>;
  hero1Ref: RefObject<HTMLDivElement | null>;
  hero2Ref: RefObject<HTMLElement | null>;
  hero2_1Ref: RefObject<HTMLElement | null>;
  hero2_2Ref: RefObject<HTMLElement | null>;
  hero2_3Ref: RefObject<HTMLDivElement | null>;
  hero3Ref: RefObject<HTMLDivElement | null>;
  hero3TextRef: RefObject<Map<number, HTMLSpanElement> | null>;
};

/**
 * ヒーローセクションのスクロールアニメーションを管理するフック
 * デスクトップとモバイルで異なるアニメーションを適用
 */
export function useHeroScrollAnimation({
  sceneNumber,
  setHeroProgress,
  setSceneProgress,
  updateProgressBar,
  initializeHero1TitleAnimation,
  updateHero1TitleAnimation,
  cleanupHero1TitleAnimation,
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
}: UseHeroScrollAnimationProps) {
  const temp = useRef(0); // sceneProgressの前回値

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        small: "(max-width: 767px)",
        large: "(min-width: 768px)",
      },
      (ctx) => {
        const { small } = ctx.conditions as { small: boolean; large: boolean };

        if (!small) {
          // hero1のタイトルアニメーション初期化
          initializeHero1TitleAnimation();

          // デスクトップ版スクロールアニメーション
          ScrollTrigger.create({
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            fastScrollEnd: true,
            preventOverlaps: true,
            onUpdate: ({ progress }) => {
              setHeroProgress(progress);

              // プログレスバー更新
              updateProgressBar(progress);

              // hero最初 スクロールアニメーション
              const heroFirstAnimationProgress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.HERO_FIRST_START,
                ANIMATION_CONSTANTS.HERO_FIRST_END
              );
              gsap.set(heroTitleWrapperRef.current, {
                scale: 1 + heroFirstAnimationProgress,
                opacity: 1 - heroFirstAnimationProgress,
              });
              gsap.set(heroTitleRef.current, {
                letterSpacing:
                  heroFirstAnimationProgress *
                  ANIMATION_VALUES.LETTER_SPACING_MAX,
              });
              gsap.set(heroTextRef.current, {
                opacity: 1 - heroFirstAnimationProgress,
                scale:
                  1 +
                  heroFirstAnimationProgress / ANIMATION_VALUES.SCALE_DIVISOR,
                yPercent:
                  heroFirstAnimationProgress * ANIMATION_VALUES.Y_PERCENT_MAX,
              });

              // hero1のタイトルアニメーション更新
              updateHero1TitleAnimation(progress);

              const hero1FedeProgress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.HERO1_FADE_START,
                ANIMATION_CONSTANTS.HERO1_FADE_END
              );
              gsap.set(hero1Ref.current, {
                "--progress": hero1FedeProgress,
              });

              // hero-2 スクロールアニメーション
              const hero2EndProgress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.HERO2_END_START,
                ANIMATION_CONSTANTS.HERO2_END_END
              );
              const hero2_1_1Progress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.HERO2_1_1_START,
                ANIMATION_CONSTANTS.HERO2_1_1_END
              );
              const hero2_1_2Progress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.HERO2_1_2_START,
                ANIMATION_CONSTANTS.HERO2_1_2_END
              );
              const hero2_1EndProgress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.HERO2_1_END_END,
                ANIMATION_CONSTANTS.HERO2_1_END_START
              );

              const hero2_2Progress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.HERO2_2_START,
                ANIMATION_CONSTANTS.HERO2_2_END
              );

              gsap.set(hero2Ref.current, {
                opacity: hero2EndProgress,
              });

              gsap.set(".hero2__anim", {
                opacity: hero2_1EndProgress,
              });
              gsap.set(hero2_1Ref.current, {
                "--progress": hero2_1_1Progress,
              });
              gsap.set(hero2_2Ref.current, {
                "--progress": hero2_1_2Progress,
              });

              gsap.set(hero2_3Ref.current, {
                "--progress": hero2_2Progress,
              });

              // hero-3 スクロールアニメーション
              const hero3StartProgress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.HERO3_START_START,
                ANIMATION_CONSTANTS.HERO3_START_END
              );
              const hero3EndProgress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.HERO3_END_START,
                ANIMATION_CONSTANTS.HERO3_END_END
              );

              gsap.set(hero3Ref.current, {
                "--progress": hero3StartProgress,
                opacity: 1 - hero3EndProgress,
                scale: 1 + hero3EndProgress,
              });

              // hero3テキストのアニメーション
              for (const [index, el] of getMap(hero3TextRef)) {
                const hero3TextProgress = calculateAnimationProgress(
                  progress,
                  ANIMATION_CONSTANTS.HERO3_TEXT_START +
                    index * ANIMATION_VALUES.HERO3_TEXT_STAGGER,
                  ANIMATION_CONSTANTS.HERO3_TEXT_END +
                    index * ANIMATION_VALUES.HERO3_TEXT_STAGGER
                );
                gsap.set(el, {
                  "--progress": hero3TextProgress,
                });
              }
              const heroEndSceneProgress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.HERO3_SCENE_START,
                ANIMATION_CONSTANTS.HERO3_SCENE_END
              );
              if (heroEndSceneProgress !== temp.current) {
                setSceneProgress(heroEndSceneProgress + sceneNumber);
              }
              temp.current = heroEndSceneProgress;
            },
          });
        } else {
          // モバイル版スクロールアニメーション
          ScrollTrigger.create({
            trigger: spHeroRef.current,
            start: "top bottom",
            end: "bottom top",
            fastScrollEnd: true,
            preventOverlaps: true,
            onUpdate: ({ progress }) => {
              setHeroProgress(progress);
              if (progress >= 1) {
                setSceneProgress(sceneNumber);
                setHeroProgress(0);
              } else {
                setSceneProgress(sceneNumber);
              }
            },
          });
        }

        return () => {
          cleanupHero1TitleAnimation();
        };
      }
    );
  }, []);
}
