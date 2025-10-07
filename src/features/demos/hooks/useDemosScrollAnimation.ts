import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject, useRef } from "react";
import {
  calculateAnimationProgress,
  calculateFadeProgress,
} from "@/utils/manageProgress";
import { getMap } from "@/utils/mapRefs";
import {
  DEMOS_ANIMATION_CONSTANTS,
  DESCRIPTION_THRESHOLDS,
} from "../constants/demosAnimationConstants";

type UseDemosScrollAnimationProps = {
  sceneNumber: number;
  setDemosProgress: (progress: number) => void;
  setSceneProgress: (progress: number) => void;
  setDemosScrollVelocity: (velocity: number) => void;
  updateProgressBar: (progress: number) => void;
  initializeTitleAnimation: () => void;
  updateTitleAnimation: (progress: number) => void;
  cleanupTitleAnimation: () => void;
  demosRef: RefObject<HTMLDivElement | null>;
  hgroupRef: RefObject<HTMLDivElement | null>;
  demosDescriptionWrapperRef: RefObject<HTMLDivElement | null>;
  demosDescriptionRef: RefObject<Map<number, HTMLElement> | null>;
  currentDescriptionNumber: RefObject<number>;
  isScrollStop: RefObject<boolean>;
};

/**
 * Demosセクションのスクロールアニメーションを管理するフック
 * デスクトップとモバイルで異なるアニメーションを適用
 */
export function useDemosScrollAnimation({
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
  isScrollStop,
}: UseDemosScrollAnimationProps) {
  const temp = useRef(0); // sceneProgressの前回値

  useGSAP((_, contextSafe) => {
    if (contextSafe === undefined) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        small: "(max-width: 767px)",
        large: "(min-width: 768px)",
      },
      (ctx) => {
        const { small } = ctx.conditions as { small: boolean; large: boolean };

        if (!small) {
          // ----- イベントハンドラー（PC版） -----
          // スクロール中の説明文表示
          const descriptionShow = (currentDescription: number) => {
            if (isScrollStop.current) return;
            currentDescriptionNumber.current = currentDescription;

            for (const [index, el] of getMap(demosDescriptionRef)) {
              if (index === currentDescription) {
                gsap.to(el, { opacity: 0.2, zIndex: 1, pointerEvents: "auto" });
              } else {
                gsap.to(el, { opacity: 0, zIndex: -1, pointerEvents: "none" });
              }
            }
          };

          const descriptionShowPerfect = () => {
            const targetElement = getMap(demosDescriptionRef).get(
              currentDescriptionNumber.current
            );
            if (targetElement) {
              gsap.to(targetElement, {
                opacity: 1,
                zIndex: 1,
                pointerEvents: "auto",
                overwrite: "auto",
              });
            }
          };

          // スクロール完了時の説明文表示
          ScrollTrigger.observe({
            target: demosDescriptionWrapperRef.current,
            onStop: () => {
              gsap.delayedCall(0.52, () => {
                isScrollStop.current = true;
              });
              gsap.delayedCall(0.53, () => {
                descriptionShowPerfect();
              });
            },
            onUp: () => {
              isScrollStop.current = false;
            },
            onDown: () => {
              isScrollStop.current = false;
            },
          });

          // マウス移動ハンドラー
          const handleMouseMove = (e: MouseEvent) => {
            const xTo = gsap.quickTo(demosDescriptionWrapperRef.current, "x", {
              duration: 0.2,
            });
            const yTo = gsap.quickTo(demosDescriptionWrapperRef.current, "y", {
              duration: 0.2,
            });
            xTo((-e.clientX - window.innerWidth / 2) * 0.01);
            yTo((-e.clientY - window.innerHeight / 2) * 0.005);
          };

          // ----- 初期化（PC版） -----
          initializeTitleAnimation();

          gsap.set(hgroupRef.current, {
            "--progress": 1,
          });

          demosDescriptionWrapperRef.current?.addEventListener(
            "mousemove",
            handleMouseMove
          );

          // ----- スクロールトリガー（PC版） -----
          ScrollTrigger.create({
            trigger: demosRef.current,
            start: "top bottom",
            end: "bottom top",
            fastScrollEnd: true,
            preventOverlaps: true,
            onUpdate: ({ progress, getVelocity }) => {
              setDemosScrollVelocity(getVelocity());
              setDemosProgress(progress);
              updateProgressBar(progress);
              updateTitleAnimation(progress);

              // 説明文の表示切り替え
              const currentDescriptionIndex =
                DESCRIPTION_THRESHOLDS.find(
                  (threshold) => progress < threshold.max
                )?.index ?? 6;
              descriptionShow(currentDescriptionIndex);

              // 説明文全体の透明度
              const demosDescriptionOpacityProgress = calculateFadeProgress(
                progress,
                DEMOS_ANIMATION_CONSTANTS.DESCRIPTION_OPACITY_START,
                DEMOS_ANIMATION_CONSTANTS.DESCRIPTION_OPACITY_END,
                DEMOS_ANIMATION_CONSTANTS.DESCRIPTION_OPACITY_FADE_START,
                DEMOS_ANIMATION_CONSTANTS.DESCRIPTION_OPACITY_FADE_END
              );
              gsap.set(demosDescriptionWrapperRef.current, {
                opacity: demosDescriptionOpacityProgress,
              });

              // シーン進行度更新（EffectComposerと連動）
              const demosProgress = calculateAnimationProgress(
                progress,
                DEMOS_ANIMATION_CONSTANTS.SCENE_PROGRESS_START,
                DEMOS_ANIMATION_CONSTANTS.SCENE_PROGRESS_END
              );
              if (demosProgress !== temp.current) {
                setSceneProgress(demosProgress + sceneNumber);
              }
              temp.current = demosProgress;
            },
          });

          // ----- クリーンアップ（PC版） -----
          return () => {
            demosDescriptionWrapperRef.current?.removeEventListener(
              "mousemove",
              handleMouseMove
            );

            cleanupTitleAnimation();
          };
        } else {
          // ----- スクロールトリガー（SP版） -----
          ScrollTrigger.create({
            trigger: hgroupRef.current,
            start: "top bottom",
            end: "bottom top",
            fastScrollEnd: true,
            preventOverlaps: true,
            onUpdate: ({ progress }) => {
              setDemosProgress(progress);
              setSceneProgress(1 + sceneNumber);
            },
          });
        }
      }
    );
  }, []);
}
