import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject, useRef } from "react";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import { ANIMATION_CONSTANTS } from "../constants/aboutAnimationConstants";

type UseAboutScrollAnimationProps = {
  sceneNumber: number;
  setAboutProgress: (progress: number) => void;
  setSceneProgress: (progress: number) => void;
  updateProgressBar: (progress: number) => void;
  initializeTitleAnimation: () => void;
  updateTitleAnimation: (progress: number) => void;
  cleanupTitleAnimation: () => void;
  aboutRef: RefObject<HTMLDivElement | null>;
  spAboutRef: RefObject<HTMLDivElement | null>;
  aboutFeedRef: RefObject<HTMLDivElement | null>;
  mainText1Ref: RefObject<HTMLParagraphElement | null>;
  mainText2Ref: RefObject<HTMLParagraphElement | null>;
  mainText3Ref: RefObject<HTMLParagraphElement | null>;
  about1ShowRef: RefObject<HTMLDivElement | null>;
  about1FeedRef: RefObject<HTMLDivElement | null>;
  about2ShowRef: RefObject<HTMLDivElement | null>;
  about2FeedRef: RefObject<HTMLDivElement | null>;
  about3Ref: RefObject<HTMLDivElement | null>;
  about4Ref: RefObject<HTMLDivElement | null>;
  aboutTitleRef: RefObject<HTMLHeadingElement | null>;
  aboutTextRef: RefObject<HTMLParagraphElement | null>;
  aboutSubTitleRef: RefObject<HTMLParagraphElement | null>;
  aboutHgroupRef: RefObject<HTMLDivElement | null>;
};

/**
 * Aboutセクションのスクロールアニメーションを管理するフック
 * デスクトップとモバイルで異なるアニメーションを適用
 */
export function useAboutScrollAnimation({
  sceneNumber,
  setAboutProgress,
  setSceneProgress,
  updateProgressBar,
  initializeTitleAnimation,
  updateTitleAnimation,
  cleanupTitleAnimation,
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
}: UseAboutScrollAnimationProps) {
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

        // 必要なrefが存在するかチェック
        if (
          !aboutTitleRef.current ||
          !aboutTextRef.current ||
          !aboutSubTitleRef.current ||
          !aboutHgroupRef.current ||
          !mainText1Ref.current ||
          !mainText2Ref.current ||
          !mainText3Ref.current ||
          !about1ShowRef.current ||
          !about1FeedRef.current ||
          !about2ShowRef.current ||
          !about2FeedRef.current ||
          !about3Ref.current ||
          !about4Ref.current ||
          !aboutFeedRef.current ||
          !spAboutRef.current
        ) {
          return;
        }

        if (!small) {
          // タイトルアニメーションの初期化
          initializeTitleAnimation();

          // デスクトップ版スクロールアニメーション
          ScrollTrigger.create({
            trigger: aboutRef.current,
            start: "top bottom",
            end: "bottom top",
            fastScrollEnd: true,
            preventOverlaps: true,
            onUpdate: ({ progress }) => {
              setAboutProgress(progress);
              updateProgressBar(progress);
              updateTitleAnimation(progress);

              // メインテキスト1のアニメーション
              const mainText1Progress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.MAIN_TEXT1_START,
                ANIMATION_CONSTANTS.MAIN_TEXT1_END
              );
              const about1ShowProgress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.ABOUT1_SHOW_START,
                ANIMATION_CONSTANTS.ABOUT1_SHOW_END
              );
              const about2ShowProgress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.ABOUT2_SHOW_START,
                ANIMATION_CONSTANTS.ABOUT2_SHOW_END
              );

              gsap.set(mainText1Ref.current, {
                "--progress": mainText1Progress,
              });
              gsap.set(about1ShowRef.current, {
                "--progress": about1ShowProgress,
              });
              gsap.set(about2ShowRef.current, {
                "--progress": about2ShowProgress,
              });

              // メインテキスト2のアニメーション
              const mainText2Progress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.MAIN_TEXT2_START,
                ANIMATION_CONSTANTS.MAIN_TEXT2_END
              );

              gsap.set(mainText2Ref.current, {
                "--progress": mainText2Progress,
              });
              gsap.set(about1FeedRef.current, {
                "--progress": mainText2Progress,
              });
              gsap.set(about3Ref.current, {
                "--progress": mainText2Progress,
              });

              // メインテキスト3のアニメーション
              const mainText3Progress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.MAIN_TEXT3_START,
                ANIMATION_CONSTANTS.MAIN_TEXT3_END
              );

              gsap.set(mainText3Ref.current, {
                "--progress": mainText3Progress,
              });
              gsap.set(about2FeedRef.current, {
                "--progress": mainText3Progress,
              });
              gsap.set(about4Ref.current, {
                "--progress": mainText3Progress,
              });

              // フェードアウトアニメーション
              const aboutOpacityProgress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.ABOUT_OPACITY_START,
                ANIMATION_CONSTANTS.ABOUT_OPACITY_END
              );
              gsap.set(aboutFeedRef.current, {
                scale: 1 + aboutOpacityProgress,
                opacity: 1 - aboutOpacityProgress,
              });

              // シーン遷移の進行度
              const aboutProgress = calculateAnimationProgress(
                progress,
                ANIMATION_CONSTANTS.SCENE_PROGRESS_START,
                ANIMATION_CONSTANTS.SCENE_PROGRESS_END
              );
              if (aboutProgress !== temp.current) {
                setSceneProgress(aboutProgress + sceneNumber);
              }
              temp.current = aboutProgress;
            },
          });
        } else {
          // モバイル版スクロールアニメーション
          ScrollTrigger.create({
            trigger: spAboutRef.current,
            start: "top bottom",
            end: "bottom top",
            fastScrollEnd: true,
            preventOverlaps: true,
            onUpdate: ({ progress }) => {
              setAboutProgress(progress);
              if (progress >= 1) {
                setSceneProgress(sceneNumber);
                setAboutProgress(0);
              } else {
                setSceneProgress(sceneNumber);
              }
            },
          });
        }

        return () => {
          cleanupTitleAnimation();
        };
      }
    );
  }, []);
}
