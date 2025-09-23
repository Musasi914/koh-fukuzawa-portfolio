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
import { useRef } from "react";

export default function Demos({ sceneNumber }: { sceneNumber: number }) {
  // base
  const demosRef = useRef<HTMLDivElement>(null!);
  const temp = useRef(0);
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const setDemosProgress = useStore((state) => state.setDemosProgress);
  const setDemosScrollVelocity = useStore(
    (state) => state.setDemosScrollVelocity
  );

  // title
  const titleRef = useRef<HTMLHeadingElement>(null!);
  const subTitleRef = useRef<HTMLParagraphElement>(null!);
  const titleTextRef = useRef<HTMLParagraphElement>(null!);
  const hgroupRef = useRef<HTMLDivElement>(null!);

  // demosDescription
  const demosDescriptionWrapperRef = useRef<HTMLDivElement>(null!);
  const demosDescriptionRef = useRef<HTMLDivElement[]>([]);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const currentDescriptionNumber = useRef<number>(0);

  useGSAP((_, contextSafe) => {
    if (contextSafe === undefined) return;

    // 定数定義
    type DescriptionIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

    // アニメーション進行度の定数
    const ANIMATION_CONSTANTS = {
      BAR_FOREGROUND_START: 0.1,
      BAR_FOREGROUND_END: 0.85,
      BAR_COLOR_CHANGE_START: 0.86,
      BAR_COLOR_CHANGE_END: 0.96,
      TITLE_START: 0.085,
      TITLE_END: 0.18,
      TITLE_TEXT_START: 0.14,
      TITLE_TEXT_END: 0.19,
      SUBTITLE_START: 0.19,
      SUBTITLE_END: 0.25,
      HGROUP_FADE_START: 0.3,
      HGROUP_FADE_END: 0.41,
      DESCRIPTION_OPACITY_START: 0.51,
      DESCRIPTION_OPACITY_END: 0.52,
      DESCRIPTION_OPACITY_FADE_START: 0.88,
      DESCRIPTION_OPACITY_FADE_END: 0.89,
      SCENE_PROGRESS_START: 0.9,
      SCENE_PROGRESS_END: 1,
    } as const;

    // 説明文の表示条件を定義
    const DESCRIPTION_THRESHOLDS = [
      { max: 0.567, index: 0 },
      { max: 0.622, index: 1 },
      { max: 0.675, index: 2 },
      { max: 0.73, index: 3 },
      { max: 0.782, index: 4 },
      { max: 0.838, index: 5 },
      { max: 1, index: 6 },
    ] as const;

    // title 初期化
    const title = SplitText.create(titleRef.current, {
      type: "chars",
    });
    gsap.set(title.chars, {
      yPercent: 10,
      xPercent: 20,
      skewX: -25,
      transformOrigin: "left bottom",
      autoAlpha: 0,
    });
    const titleText = SplitText.create(titleTextRef.current, {
      type: "lines",
    });
    gsap.set(titleText.lines, {
      autoAlpha: 0,
      yPercent: 100,
    });

    // masktoright
    gsap.set(hgroupRef.current, {
      "--progress": 1,
    });

    // discription 移動イベント
    for (const el of demosDescriptionRef.current) {
      gsap.set(el, {
        autoAlpha: 0,
      });
    }
    const descriptionShow = contextSafe(
      (currentDescription: DescriptionIndex) => {
        currentDescriptionNumber.current = currentDescription;
        for (const [index, el] of demosDescriptionRef.current.entries()) {
          if (index === currentDescription) {
            gsap.to(el, { autoAlpha: 0.3 });
          } else {
            gsap.to(el, { autoAlpha: 0 });
          }
        }
      }
    );
    const descriptionShowPerfect = contextSafe(() => {
      gsap.to(demosDescriptionRef.current[currentDescriptionNumber.current], {
        autoAlpha: 1,
      });
    });

    // マウス位置でdemosDescriptionWrapperRefを移動
    let xTo = gsap.quickTo(demosDescriptionWrapperRef.current, "x", {
      duration: 0.2,
    });
    let yTo = gsap.quickTo(demosDescriptionWrapperRef.current, "y", {
      duration: 0.2,
    });

    const xMove = contextSafe((fn: gsap.QuickToFunc, num: number) => {
      fn(num);
    });
    const yMove = contextSafe((fn: gsap.QuickToFunc, num: number) => {
      fn(num);
    });

    // マウスイベントハンドラーを一度だけ定義
    const handleMouseMove = contextSafe((e: MouseEvent) => {
      xMove(xTo, (-e.clientX - window.innerWidth / 2) * 0.01);
      yMove(yTo, (-e.clientY - window.innerHeight / 2) * 0.005);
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
            yPercent: (1 - titleProgress) * 10,
            xPercent: (1 - titleProgress) * 20,
            skewX: (1 - titleProgress) * -25,
            autoAlpha: titleProgress,
          });
        }

        for (const [index, line] of titleText.lines.entries()) {
          const titleTextProgress = calculateAnimationProgress(
            progress,
            ANIMATION_CONSTANTS.TITLE_TEXT_START + index * 0.008,
            ANIMATION_CONSTANTS.TITLE_TEXT_END + index * 0.008
          );
          gsap.set(line, {
            autoAlpha: titleTextProgress,
            yPercent: (1 - titleTextProgress) * 100,
          });
        }

        const subTitleProgress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.SUBTITLE_START,
          ANIMATION_CONSTANTS.SUBTITLE_END
        );
        gsap.set(subTitleRef.current, {
          autoAlpha: subTitleProgress,
          yPercent: (1 - subTitleProgress) * 10,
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

        // demosDescription更新
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }

        scrollTimeoutRef.current = setTimeout(() => {
          descriptionShowPerfect();
        }, 100);

        // 説明文の表示を最適化
        const currentDescriptionIndex =
          DESCRIPTION_THRESHOLDS.find((threshold) => progress < threshold.max)
            ?.index ?? 6;
        descriptionShow(currentDescriptionIndex as DescriptionIndex);

        // マウス位置でdemosDescriptionWrapperRefを移動（イベントリスナーは既に登録済み）

        // 全体opacity
        const demosDescriptionOpacityProgress = calculateFadeProgress(
          progress,
          ANIMATION_CONSTANTS.DESCRIPTION_OPACITY_START,
          ANIMATION_CONSTANTS.DESCRIPTION_OPACITY_END,
          ANIMATION_CONSTANTS.DESCRIPTION_OPACITY_FADE_START,
          ANIMATION_CONSTANTS.DESCRIPTION_OPACITY_FADE_END
        );
        gsap.set(demosDescriptionWrapperRef.current, {
          autoAlpha: demosDescriptionOpacityProgress,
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
  });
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
              ref={titleRef}
              id="demos-title"
              className="font-serif text-8xl-en tracking-tight flex flex-col"
            >
              <span>
                Several <span className="italic text-accent">Demos</span>
              </span>
              <span>as exercises</span>
            </h2>
            <p
              ref={subTitleRef}
              className="absolute right-0 font-bold text-4xl flex items-center gap-2"
            >
              <span className="inline-block w-8 h-1 bg-foreground"></span>
              制作デモ
            </p>
          </hgroup>
          <p ref={titleTextRef} className="mt-8">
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
          className="sticky top-0 h-screen wrapper grid items-center content-end py-8 text-center"
        >
          <section
            ref={(el) => {
              demosDescriptionRef.current[0] = el as HTMLDivElement;
            }}
            className="col-span-full row-span-full grid justify-items-center gap-2"
          >
            <h3 className="font-serif text-2xl">
              3Dモデル表現とインタラクティブメニューの実装練習
            </h3>
            <p className="text-xs text-textgray">
              React, Next.js, TS, React-Three-Fiber, GSAP, TailwindCSS, Lenis
            </p>
            <a
              href="https://github.com/Musasi914/awaaards-like"
              target="_blank"
              rel="noopener"
              className="relative flex gap-1 items-center hover:italic hover:font-serif mt-2"
            >
              <span className="absolute w-full h-[1px] bg-foreground top-full"></span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              GitHub
            </a>
          </section>
          <section
            ref={(el) => {
              demosDescriptionRef.current[1] = el as HTMLDivElement;
            }}
            className="col-span-full row-span-full grid justify-items-center gap-2"
          >
            <h3 className="font-serif text-2xl">Three.js GPGPU の練習</h3>
            <p className="text-xs text-textgray">Three.js</p>
          </section>
          <section
            ref={(el) => {
              demosDescriptionRef.current[2] = el as HTMLDivElement;
            }}
            className="col-span-full row-span-full grid justify-items-center gap-2"
          >
            <h3 className="font-serif text-2xl">半年ぶりNext.jsの復習</h3>
            <p className="text-xs text-textgray">
              React, Next.js, TS, TailwindCSS, lenis
            </p>
            <a
              href="https://github.com/Musasi914/hotel-visually"
              target="_blank"
              rel="noopener"
              className="relative flex gap-1 items-center hover:italic hover:font-serif mt-2"
            >
              <span className="absolute w-full h-[1px] bg-foreground top-full"></span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              GitHub
            </a>
          </section>
          <section
            ref={(el) => {
              demosDescriptionRef.current[3] = el as HTMLDivElement;
            }}
            className="col-span-full row-span-full grid justify-items-center gap-2"
          >
            <h3 className="font-serif text-2xl">GSAP練習、shadcn/uiの試用</h3>
            <p className="text-xs text-textgray">
              React, TS, TailwindCSS, GSAP, Lenis
            </p>
            <a
              href="https://github.com/Musasi914/lenis-copy"
              target="_blank"
              rel="noopener"
              className="relative flex gap-1 items-center hover:italic hover:font-serif mt-2"
            >
              <span className="absolute w-full h-[1px] bg-foreground top-full"></span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              GitHub
            </a>
          </section>
          <section
            ref={(el) => {
              demosDescriptionRef.current[4] = el as HTMLDivElement;
            }}
            className="col-span-full row-span-full grid justify-items-center gap-2"
          >
            <h3 className="font-serif text-2xl">
              ロゴ→商品へとパーティクル移動
            </h3>
            <p className="text-xs text-textgray">Three.js</p>
          </section>
          <section
            ref={(el) => {
              demosDescriptionRef.current[5] = el as HTMLDivElement;
            }}
            className="col-span-full row-span-full grid justify-items-center gap-2"
          >
            <h3 className="font-serif text-2xl">
              GSAP練習、MPA のページ遷移アニメーション
            </h3>
            <p className="text-xs text-textgray">HTML, CSS, TS, GSAP, swup</p>
            <a
              href="https://github.com/Musasi914/eduardbodak"
              target="_blank"
              rel="noopener"
              className="relative flex gap-1 items-center hover:italic hover:font-serif mt-2"
            >
              <span className="absolute w-full h-[1px] bg-foreground top-full"></span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              GitHub
            </a>
          </section>
          <section
            ref={(el) => {
              demosDescriptionRef.current[6] = el as HTMLDivElement;
            }}
            className="col-span-full row-span-full grid justify-items-center gap-2"
          >
            <h3 className="font-serif text-2xl">
              GSAP、Three.jsを用いた初のサイト模写
            </h3>
            <p className="text-xs text-textgray">
              HTML, CSS, TS, GSAP, Three.js
            </p>
            <a
              href="https://github.com/Musasi914/sofi"
              target="_blank"
              rel="noopener"
              className="relative flex gap-1 items-center hover:italic hover:font-serif mt-2"
            >
              <span className="absolute w-full h-[1px] bg-foreground top-full"></span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              GitHub
            </a>
          </section>
        </div>
      </div>
    </section>
  );
}
