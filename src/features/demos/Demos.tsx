"use client";

import { useStore } from "@/store/store";
import {
  calculateAnimationProgress,
  calculateFadeProgress,
} from "@/utils/manageProgress";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef, memo } from "react";
import { DEMOS_DATA } from "./constants/demosData";
import DemoItem from "./components/DemoItem";
import { useProgressBar } from "@/features/progressBar/hooks/useProgressBar";
import { PROGRESS_BAR_CONFIGS } from "@/features/progressBar/constants/progressBarConfigs";
import { useTitleAnimation } from "@/features/titleAnimation/hooks/useTitleAnimation";
import {
  TITLE_ANIMATION_CONFIGS,
  TITLE_ANIMATION_CONSTANTS,
} from "@/features/titleAnimation/constants/titleAnimationConfigs";
import { getMap } from "@/utils/mapRefs";

// 定数をコンポーネント外に移動してメモ化
const ANIMATION_CONSTANTS = {
  DESCRIPTION_OPACITY_START: 0.51,
  DESCRIPTION_OPACITY_END: 0.52,
  DESCRIPTION_OPACITY_FADE_START: 0.88,
  DESCRIPTION_OPACITY_FADE_END: 0.89,
  SCENE_PROGRESS_START: 0.9,
  SCENE_PROGRESS_END: 1,
} as const;

const DESCRIPTION_THRESHOLDS = [
  { max: 0.567, index: 0 },
  { max: 0.622, index: 1 },
  { max: 0.675, index: 2 },
  { max: 0.73, index: 3 },
  { max: 0.782, index: 4 },
  { max: 0.838, index: 5 },
  { max: 1, index: 6 },
] as const;

function Demos({ sceneNumber }: { sceneNumber: number }) {
  // base
  const demosRef = useRef<HTMLDivElement>(null);
  const temp = useRef(0);
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const setDemosProgress = useStore((state) => state.setDemosProgress);
  const setDemosScrollVelocity = useStore(
    (state) => state.setDemosScrollVelocity
  );

  // プログレスバー管理
  const { updateProgressBar } = useProgressBar(PROGRESS_BAR_CONFIGS.DEMOS);

  // title
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subTitleRef = useRef<HTMLParagraphElement>(null);
  const titleTextRef = useRef<HTMLParagraphElement>(null);
  const hgroupRef = useRef<HTMLDivElement>(null);

  // タイトルアニメーション管理
  const { initializeTitleAnimation, updateTitleAnimation, cleanup } =
    useTitleAnimation(
      TITLE_ANIMATION_CONFIGS.DEMOS,
      {
        titleRef: titleRef,
        titleTextRef: titleTextRef,
        subtitleRef: subTitleRef,
        hgroupRef: hgroupRef,
      },
      TITLE_ANIMATION_CONSTANTS.DEMOS
    );

  // demosDescription
  const demosDescriptionWrapperRef = useRef<HTMLDivElement>(null);
  const demosDescriptionRef = useRef<Map<number, HTMLElement> | null>(null);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const currentDescriptionNumber = useRef<number>(0);

  useGSAP((_, contextSafe) => {
    if (contextSafe === undefined) return;

    // スクロール中
    const descriptionShow = (currentDescription: number) => {
      currentDescriptionNumber.current = currentDescription;

      for (const [index, el] of getMap(demosDescriptionRef)) {
        if (index === currentDescription) {
          gsap.to(el, { autoAlpha: 0.3 });
        } else {
          gsap.to(el, { autoAlpha: 0 });
        }
      }
    };

    // スクロール完了
    const descriptionShowPerfect = () => {
      const targetElement = getMap(demosDescriptionRef).get(
        currentDescriptionNumber.current
      );
      if (targetElement) {
        gsap.to(targetElement, {
          autoAlpha: 1,
        });
      }
    };

    // マウス移動ハンドラーをメモ化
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

    // タイトルアニメーションの初期化
    initializeTitleAnimation();

    // masktoright
    gsap.set(hgroupRef.current, {
      "--progress": 1,
    });

    // マウスイベントリスナーを登録
    window.addEventListener("mousemove", handleMouseMove);

    ScrollTrigger.create({
      trigger: demosRef.current,
      start: "top bottom",
      end: "bottom top",
      fastScrollEnd: true,
      preventOverlaps: true,
      onUpdate: ({ progress, getVelocity }) => {
        setDemosScrollVelocity(getVelocity());
        setDemosProgress(progress);

        // プログレスバー更新
        updateProgressBar(progress);

        // タイトルアニメーション更新
        updateTitleAnimation(progress);

        // 説明文の表示を最適化
        const currentDescriptionIndex =
          DESCRIPTION_THRESHOLDS.find((threshold) => progress < threshold.max)
            ?.index ?? 6;
        descriptionShow(currentDescriptionIndex);

        // demosDescription更新
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }

        scrollTimeoutRef.current = setTimeout(() => {
          descriptionShowPerfect();
        }, 100);

        // 全体opacity
        const demosDescriptionOpacityProgress = calculateFadeProgress(
          progress,
          ANIMATION_CONSTANTS.DESCRIPTION_OPACITY_START,
          ANIMATION_CONSTANTS.DESCRIPTION_OPACITY_END,
          ANIMATION_CONSTANTS.DESCRIPTION_OPACITY_FADE_START,
          ANIMATION_CONSTANTS.DESCRIPTION_OPACITY_FADE_END
        );
        gsap.set(demosDescriptionWrapperRef.current, {
          opacity: demosDescriptionOpacityProgress,
        });

        // SceneProgressを更新
        const demosProgress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.SCENE_PROGRESS_START,
          ANIMATION_CONSTANTS.SCENE_PROGRESS_END
        );
        if (demosProgress !== temp.current) {
          setSceneProgress(demosProgress + sceneNumber);
        }
        temp.current = demosProgress;
      },
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cleanup();
    };
  }, []);
  return (
    <section ref={demosRef} aria-labelledby="demos-title">
      <div
        id="demos"
        ref={hgroupRef}
        className="h-[500vh] relative contain-paint mask-left-to-right"
      >
        <div className="sticky wrapper top-0 h-screen grid justify-center content-center py-8">
          <hgroup className="relative">
            <h2
              ref={subTitleRef}
              className="absolute right-0 font-bold text-4xl flex items-center gap-2"
              id="demos-title"
            >
              <span className="inline-block w-8 h-1 bg-foreground"></span>
              制作デモ
            </h2>
            <div
              role="text"
              ref={titleRef}
              className="font-serif text-8xl-en tracking-tight flex flex-col"
            >
              <span>
                Several <span className="italic text-accent">Demos</span>
              </span>
              <span>as exercises</span>
            </div>
          </hgroup>
          <p role="text" ref={titleTextRef} className="mt-8">
            練習の一環として制作したデモサイトのいくつかを紹介します。
            <br />
            実際に見て気になったデザインやYouTubeの動画を参考に短時間で再現したもので、
            <br />
            本番環境レベルには至っていませんので、少しだけ紹介しています。
          </p>
        </div>
      </div>

      {/* demos本編 */}
      <div className="h-[600vh] relative contain-paint">
        <div
          ref={demosDescriptionWrapperRef}
          className="sticky top-0 h-screen wrapper grid items-center content-end py-8 text-center "
        >
          {DEMOS_DATA.map((data) => {
            return (
              <DemoItem
                key={data.id}
                data={data}
                demosDescriptionRef={demosDescriptionRef}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

// React.memoでコンポーネント全体をメモ化
export default memo(Demos);
