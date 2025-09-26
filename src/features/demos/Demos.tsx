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

// 定数をコンポーネント外に移動してメモ化
const ANIMATION_CONSTANTS = {
  BAR_FOREGROUND_START: 0.51,
  BAR_FOREGROUND_END: 0.85,
  BAR_COLOR_CHANGE_START: 0.86,
  BAR_COLOR_CHANGE_END: 0.96,
  TITLE_START: 0.085,
  TITLE_END: 0.13,
  TITLE_TEXT_START: 0.14,
  TITLE_TEXT_END: 0.18,
  SUBTITLE_START: 0.19,
  SUBTITLE_END: 0.22,
  HGROUP_FADE_START: 0.3,
  HGROUP_FADE_END: 0.41,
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

  // title
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subTitleRef = useRef<HTMLParagraphElement>(null);
  const titleTextRef = useRef<HTMLParagraphElement>(null);
  const hgroupRef = useRef<HTMLDivElement>(null);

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

      for (const [index, el] of demosDescriptionRef.current ?? []) {
        if (index === currentDescription) {
          gsap.to(el, { autoAlpha: 0.3 });
        } else {
          gsap.to(el, { autoAlpha: 0 });
        }
      }
    };

    // スクロール完了
    const descriptionShowPerfect = () => {
      const targetElement = demosDescriptionRef.current?.get(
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

    // title 初期化
    const title = SplitText.create(titleRef.current, {
      type: "chars",
    });
    gsap.set(title.chars, {
      yPercent: 30,
      xPercent: 20,
      skewX: -25,
      transformOrigin: "left bottom",
      opacity: 0,
    });
    const titleText = SplitText.create(titleTextRef.current, {
      type: "lines",
    });
    gsap.set(titleText.lines, {
      opacity: 0,
      yPercent: 100,
    });
    gsap.set(subTitleRef.current, {
      yPercent: 80,
    });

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

        // progressbar
        const barForegroundProgress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.BAR_FOREGROUND_START,
          ANIMATION_CONSTANTS.BAR_FOREGROUND_END
        );
        gsap.set("#bar-foreground", {
          width: barForegroundProgress * 100 + "%",
        });
        const barForegroundColorChangeProgress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.BAR_COLOR_CHANGE_START,
          ANIMATION_CONSTANTS.BAR_COLOR_CHANGE_END
        );
        gsap.set("#bar-foreground", {
          opacity: 1 - barForegroundColorChangeProgress,
        });
        if (progress > ANIMATION_CONSTANTS.BAR_COLOR_CHANGE_END) {
          gsap.set("#bar-foreground", {
            width: 0,
            opacity: 1,
          });
        }

        // title
        for (const [index, char] of title.chars.entries()) {
          const titleProgress = calculateAnimationProgress(
            progress,
            ANIMATION_CONSTANTS.TITLE_START + index * 0.004,
            ANIMATION_CONSTANTS.TITLE_END + index * 0.004
          );
          gsap.set(char, {
            yPercent: (1 - titleProgress) * 30,
            xPercent: (1 - titleProgress) * 20,
            skewX: (1 - titleProgress) * -25,
            opacity: titleProgress,
          });
        }

        for (const [index, line] of titleText.lines.entries()) {
          const titleTextProgress = calculateAnimationProgress(
            progress,
            ANIMATION_CONSTANTS.TITLE_TEXT_START + index * 0.008,
            ANIMATION_CONSTANTS.TITLE_TEXT_END + index * 0.008
          );
          gsap.set(line, {
            opacity: titleTextProgress,
            yPercent: (1 - titleTextProgress) * 100,
          });
        }

        const subTitleProgress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.SUBTITLE_START,
          ANIMATION_CONSTANTS.SUBTITLE_END
        );
        gsap.set(subTitleRef.current, {
          opacity: subTitleProgress,
          yPercent: (1 - subTitleProgress) * 80,
          xPercent: (1 - subTitleProgress) * 20,
          skewX: (1 - subTitleProgress) * -25,
        });

        const demosHgroupProgress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.HGROUP_FADE_START,
          ANIMATION_CONSTANTS.HGROUP_FADE_END
        );
        gsap.set(hgroupRef.current, {
          "--progress": 1 - demosHgroupProgress,
        });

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
