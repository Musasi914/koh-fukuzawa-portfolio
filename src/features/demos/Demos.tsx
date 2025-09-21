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
  const currentDescription = useRef<-1 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7>(-1);

  useGSAP((_, contextSafe) => {
    if (contextSafe === undefined) return;

    // title 初期化
    const title = SplitText.create(titleRef.current, {
      type: "chars",
    });
    gsap.set(title.chars, {
      yPercent: 10,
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

    // masktoright
    gsap.set(hgroupRef.current, {
      "--progress": 1,
    });

    // discription 移動イベント
    for (const el of demosDescriptionRef.current) {
      gsap.set(el, {
        xPercent: 50,
        yPercent: 10,
        rotateY: -60,
        scale: 1.1,
        opacity: 0,
      });
    }
    const descriptionMove = contextSafe(
      (
        currentDescription: -1 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7,
        scrollDirection: -1 | 1
      ) => {
        // 古いやつを移動
        if (demosDescriptionRef.current[currentDescription]) {
          gsap.fromTo(
            demosDescriptionRef.current[currentDescription],
            {
              xPercent: 0,
              yPercent: 0,
              translateZ: 0,
              rotateY: 0,
              scale: 1,
            },
            {
              xPercent: 50 * -scrollDirection,
              yPercent: 10,
              translateZ: 100,
              opacity: 0,
              rotateY: 60 * scrollDirection,
              scale: 1.1,
              overwrite: true,
              duration: 0.6,
            }
          );
        }

        if (demosDescriptionRef.current[currentDescription + scrollDirection]) {
          // 新規を移動
          gsap.fromTo(
            demosDescriptionRef.current[currentDescription + scrollDirection],
            {
              xPercent: 50 * scrollDirection,
              yPercent: 10,
              translateZ: 100,
              rotateY: 60 * -scrollDirection,
              scale: 1.1,
              opacity: 0,
            },
            {
              xPercent: 0,
              yPercent: 0,
              translateZ: 0,
              rotateY: 0,
              scale: 1,
              opacity: 1,
              overwrite: true,
              duration: 0.6,
            }
          );
        }
      }
    );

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
    demosRef.current.addEventListener("mousemove", (e: MouseEvent) => {
      xMove(xTo, (-e.clientX - window.innerWidth / 2) * 0.01);
      yMove(yTo, (-e.clientY - window.innerHeight / 2) * 0.005);
    });

    ScrollTrigger.create({
      trigger: demosRef.current,
      start: "top bottom",
      end: "bottom top",
      fastScrollEnd: true,
      preventOverlaps: true,
      onUpdate: ({ progress, getVelocity, direction }) => {
        setDemosScrollVelocity(getVelocity());
        setDemosProgress(progress);

        

        // progressbar
        const barForegroundProgress = calculateAnimationProgress(
          progress,
          0.1,
          0.85
        );
        gsap.set("#bar-foreground", {
          width: barForegroundProgress * 100 + "%",
        });
        const barForegroundColorChangeProgress = calculateAnimationProgress(
          progress,
          0.86,
          0.96
        );
        gsap.set("#bar-foreground", {
          opacity: 1 - barForegroundColorChangeProgress,
        });
        if (progress > 0.96) {
          gsap.set("#bar-foreground", {
            width: 0,
            opacity: 1,
          });
        }

        // title
        for (const [index, char] of title.chars.entries()) {
          const titleProgress = calculateAnimationProgress(
            progress,
            0.085 + index * 0.004,
            0.18 + index * 0.004
          );
          gsap.set(char, {
            yPercent: (1 - titleProgress) * 10,
            xPercent: (1 - titleProgress) * 20,
            skewX: (1 - titleProgress) * -25,
            opacity: titleProgress,
          });
        }

        for (const [index, line] of titleText.lines.entries()) {
          const titleTextProgress = calculateAnimationProgress(
            progress,
            0.14 + index * 0.008,
            0.19 + index * 0.008
          );
          gsap.set(line, {
            opacity: titleTextProgress,
            yPercent: (1 - titleTextProgress) * 100,
          });
        }

        const subTitleProgress = calculateAnimationProgress(
          progress,
          0.19,
          0.25
        );
        gsap.set(subTitleRef.current, {
          opacity: subTitleProgress,
          yPercent: (1 - subTitleProgress) * 10,
          xPercent: (1 - subTitleProgress) * 20,
          skewX: (1 - subTitleProgress) * -25,
        });

        const demosHgroupProgress = calculateAnimationProgress(
          progress,
          0.3,
          0.41
        );
        gsap.set(hgroupRef.current, {
          "--progress": 1 - demosHgroupProgress,
        });

        // demosDescription更新
        if (progress < 0.52 && currentDescription.current === 0) {
          descriptionMove(currentDescription.current, direction as -1 | 1);
          currentDescription.current = -1;
        } else if (
          progress > 0.52 &&
          progress < 0.567 &&
          (currentDescription.current === 1 ||
            currentDescription.current === -1)
        ) {
          descriptionMove(currentDescription.current, direction as -1 | 1);
          currentDescription.current = 0;
        } else if (
          progress > 0.567 &&
          progress < 0.622 &&
          (currentDescription.current === 2 || currentDescription.current === 0)
        ) {
          descriptionMove(currentDescription.current, direction as -1 | 1);
          currentDescription.current = 1;
        } else if (
          progress > 0.622 &&
          progress < 0.675 &&
          (currentDescription.current === 3 || currentDescription.current === 1)
        ) {
          descriptionMove(currentDescription.current, direction as -1 | 1);
          currentDescription.current = 2;
        } else if (
          progress > 0.675 &&
          progress < 0.73 &&
          (currentDescription.current === 4 || currentDescription.current === 2)
        ) {
          descriptionMove(currentDescription.current, direction as -1 | 1);
          currentDescription.current = 3;
        } else if (
          progress > 0.73 &&
          progress < 0.782 &&
          (currentDescription.current === 5 || currentDescription.current === 3)
        ) {
          descriptionMove(currentDescription.current, direction as -1 | 1);
          currentDescription.current = 4;
        } else if (
          progress > 0.782 &&
          progress < 0.838 &&
          (currentDescription.current === 6 || currentDescription.current === 4)
        ) {
          descriptionMove(currentDescription.current, direction as -1 | 1);
          currentDescription.current = 5;
        } else if (
          progress > 0.838 &&
          progress < 0.88 &&
          (currentDescription.current === 7 || currentDescription.current === 5)
        ) {
          descriptionMove(currentDescription.current, direction as -1 | 1);
          currentDescription.current = 6;
        } else if (
          progress > 0.88 &&
          (currentDescription.current === 0 || currentDescription.current === 6)
        ) {
          descriptionMove(currentDescription.current, direction as -1 | 1);
          currentDescription.current = 7;
        }

        // 0.512 0.89
        // 全体opaity
        const demosDescriptionOpacityProgress = calculateFadeProgress(
          progress,
          0.51,
          0.52,
          0.88,
          0.89
        );
        gsap.set(demosDescriptionWrapperRef.current, {
          opacity: demosDescriptionOpacityProgress,
        });

        // SceneProgressを更新
        const demosProgress = calculateAnimationProgress(progress, 0.9, 1);
        if (demosProgress !== temp.current) {
          setSceneProgress(demosProgress + sceneNumber);
        }
        temp.current = demosProgress;
      },
    });

    return () => {
      demosRef.current.removeEventListener("mousemove", (e: MouseEvent) => {
        xMove(xTo, (-e.clientX - window.innerWidth / 2) * 0.02);
        yMove(yTo, (-e.clientY - window.innerHeight / 2) * 0.04);
      });
    };
  }, []);
  return (
    <section ref={demosRef} aria-labelledby="demos-title">
      <div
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
          className="sticky top-0 h-screen wrapper grid justify-center items-center content-end py-8 text-center perspective-distant"
        >
          <section
            ref={(el) => {
              demosDescriptionRef.current[0] = el as HTMLDivElement;
            }}
            className="col-span-full row-span-full grid gap-2"
          >
            <h3>
              インタラクティブなハンバーガーメニューと
              <br />
              3Dモデルを用いたデザインの練習
            </h3>
            <p className="text-textgray text-xs">
              React, Next.js, TS, React-Three-Fiber, GSAP, TailwindCSS, Lenis
            </p>
            <a
              href="https://github.com/Musasi914/awaaards-like"
              target="_blank"
              rel="noopener"
              className="flex justify-center items-center hover:italic hover:font-serif transition-opacity"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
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
            className="col-span-full row-span-full grid gap-2"
          >
            <h3>Three.js GPGPU の練習</h3>
            <p className="text-textgray text-xs">Three.js</p>
          </section>
          <section
            ref={(el) => {
              demosDescriptionRef.current[2] = el as HTMLDivElement;
            }}
            className="col-span-full row-span-full grid gap-2"
          >
            <h3>半年ぶりNext.jsの復習</h3>
            <p className="text-textgray text-xs">
              React, Next.js, TS, TailwindCSS, lenis
            </p>
            <a
              href="https://github.com/Musasi914/hotel-visually"
              target="_blank"
              rel="noopener"
              className="flex justify-center items-center hover:italic hover:font-serif transition-opacity"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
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
            className="col-span-full row-span-full grid gap-2"
          >
            <h3>GSAP練習、shadcn/uiの試用</h3>
            <p className="text-textgray text-xs">
              React, TS, TailwindCSS, GSAP, Lenis
            </p>
            <a
              href="https://github.com/Musasi914/lenis-copy"
              target="_blank"
              rel="noopener"
              className="flex justify-center items-center hover:italic hover:font-serif transition-opacity"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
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
            className="col-span-full row-span-full grid gap-2"
          >
            <h3>ロゴ→商品へとパーティクル移動</h3>
            <p className="text-textgray text-xs">Three.js</p>
          </section>
          <section
            ref={(el) => {
              demosDescriptionRef.current[5] = el as HTMLDivElement;
            }}
            className="col-span-full row-span-full grid gap-2"
          >
            <h3>GSAP練習、MPA のページ遷移アニメーション</h3>
            <p className="text-textgray text-xs">HTML, CSS, TS, GSAP, swup</p>
            <a
              href="https://github.com/Musasi914/eduardbodak"
              target="_blank"
              rel="noopener"
              className="flex justify-center items-center hover:italic hover:font-serif transition-opacity"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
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
            className="col-span-full row-span-full grid gap-2"
          >
            <h3>GSAP、Three.jsを用いた初のサイト模写</h3>
            <p className="text-textgray text-xs">
              HTML, CSS, TS, GSAP, Three.js
            </p>
            <a
              href="https://github.com/Musasi914/sofi"
              target="_blank"
              rel="noopener"
              className="flex justify-center items-center hover:italic hover:font-serif transition-opacity"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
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
