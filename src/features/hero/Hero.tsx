"use client";

import { useStore } from "@/store/store";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { memo, useMemo, useRef } from "react";
import { HERO_2_TEXT } from "./constants";
import { calculateAnimationProgress } from "@/utils/manageProgress";
gsap.registerPlugin(ScrollTrigger, SplitText);

function Hero({ sceneNumber }: { sceneNumber: number }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const setHeroProgress = useStore((state) => state.setHeroProgress);
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  // heroProgressの前回の値に格納するためのtemp
  const temp = useRef(0);

  // ページ最初
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroTitleWrapperRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);

  // hero1
  const hero1Ref = useRef<HTMLDivElement>(null);
  const hero1TitleRef = useRef<HTMLHeadingElement>(null);
  const hero1SubTitleRef = useRef<HTMLParagraphElement>(null);
  const hero1TextRef = useRef<HTMLParagraphElement>(null);

  // hero2
  const hero2Ref = useRef<HTMLDivElement>(null);
  const hero2_1Ref = useRef<HTMLDivElement>(null);
  const hero2_2Ref = useRef<HTMLDivElement>(null);
  const hero2_3Ref = useRef<HTMLDivElement>(null);

  // hero3
  const hero3Ref = useRef<HTMLDivElement>(null);
  const hero3TextRef = useRef<HTMLSpanElement[]>([]);

  // アニメーション進行度の定数をメモ化
  const ANIMATION_CONSTANTS = useMemo(
    () =>
      ({
        // Progress bar
        BAR_FOREGROUND_START: 0,
        BAR_FOREGROUND_END: 0.9,
        BAR_COLOR_CHANGE_START: 0.9,
        BAR_COLOR_CHANGE_END: 0.96,

        // Hero first animation
        HERO_FIRST_START: 0,
        HERO_FIRST_END: 0.044,

        // Hero1 animation
        HERO1_TITLE_START: 0.09,
        HERO1_TITLE_END: 0.14,
        HERO1_TEXT_START: 0.13,
        HERO1_TEXT_END: 0.16,
        HERO1_SUBTITLE_START: 0.13,
        HERO1_SUBTITLE_END: 0.18,
        HERO1_FADE_START: 0.25,
        HERO1_FADE_END: 0.314,

        // Hero2 animation
        HERO2_END_START: 0.718,
        HERO2_END_END: 0.668,
        HERO2_1_1_START: 0.365,
        HERO2_1_1_END: 0.41,
        HERO2_1_2_START: 0.38,
        HERO2_1_2_END: 0.43,
        HERO2_1_END_START: 0.47,
        HERO2_1_END_END: 0.51,
        HERO2_2_START: 0.53,
        HERO2_2_END: 0.59,

        // Hero3 animation
        HERO3_START_START: 0.77,
        HERO3_START_END: 0.87,
        HERO3_END_START: 0.9,
        HERO3_END_END: 0.95,
        HERO3_TEXT_START: 0.77,
        HERO3_TEXT_END: 0.82,
        HERO3_SCENE_START: 0.95,
        HERO3_SCENE_END: 1,
      } as const),
    []
  );

  // loading完了アニメーション
  const heroTitleSplited = useRef<SplitText>(null);
  const pageLoadingAnimationRefs = useRef<HTMLSpanElement[]>([]);
  const isPageLoading = useStore((state) => state.isPageLoading);

  useGSAP(() => {
    if (
      !isPageLoading &&
      heroTitleSplited.current &&
      heroTitleSplited.current.chars
    ) {
      gsap.fromTo(
        heroTitleSplited.current.chars,
        {
          yPercent: 100,
        },
        {
          yPercent: 0,
          stagger: 0.05,
        }
      );
      gsap.fromTo(
        pageLoadingAnimationRefs.current,
        {
          yPercent: 100,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          delay: 0.3,
          stagger: 0.05,
        }
      );
    }
  }, [isPageLoading]);

  // スクロールアニメーション
  useGSAP(() => {
    // ローディング完了準備
    heroTitleSplited.current = SplitText.create(heroTitleRef.current, {
      type: "chars",
    });
    gsap.set(heroTitleSplited.current.chars, {
      yPercent: 100,
    });
    for (const el of pageLoadingAnimationRefs.current) {
      gsap.set(el, {
        yPercent: 100,
        opacity: 0,
      });
    }

    // hero1準備
    const hero1Title = SplitText.create(hero1TitleRef.current, {
      type: "chars",
    });
    const hero1Text = SplitText.create(hero1TextRef.current, {
      type: "lines",
    });

    gsap.set(hero1Title.chars, {
      yPercent: 10,
      xPercent: 20,
      skewX: -25,
      transformOrigin: "left bottom",
      opacity: 0,
    });
    gsap.set(hero1Text.lines, {
      opacity: 0,
      yPercent: 100,
    });
    gsap.set(hero1SubTitleRef.current, {
      opacity: 0,
      yPercent: 10,
      xPercent: 20,
      skewX: -25,
      transformOrigin: "left bottom",
    });

    // スクロールアニメーション
    ScrollTrigger.create({
      trigger: heroRef.current,
      start: "top top",
      end: "bottom top",
      fastScrollEnd: true,
      preventOverlaps: true,
      onUpdate: ({ progress }) => {
        setHeroProgress(progress);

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
          letterSpacing: heroFirstAnimationProgress * 30,
        });
        gsap.set(heroTextRef.current, {
          opacity: 1 - heroFirstAnimationProgress,
          scale: 1 + heroFirstAnimationProgress / 2,
          yPercent: heroFirstAnimationProgress * 200,
        });

        // hero1 スクロールアニメーション
        for (const [index, char] of hero1Title.chars.entries()) {
          const hero1TitleProgress = calculateAnimationProgress(
            progress,
            ANIMATION_CONSTANTS.HERO1_TITLE_START + index * 0.002,
            ANIMATION_CONSTANTS.HERO1_TITLE_END + index * 0.002
          );
          gsap.set(char, {
            yPercent: (1 - hero1TitleProgress) * 10,
            xPercent: (1 - hero1TitleProgress) * 20,
            skewX: (1 - hero1TitleProgress) * -25,
            opacity: hero1TitleProgress,
          });
        }

        for (const [index, line] of hero1Text.lines.entries()) {
          const hero1TextProgress = calculateAnimationProgress(
            progress,
            ANIMATION_CONSTANTS.HERO1_TEXT_START + index * 0.004,
            ANIMATION_CONSTANTS.HERO1_TEXT_END + index * 0.004
          );
          gsap.set(line, {
            opacity: hero1TextProgress,
            yPercent: (1 - hero1TextProgress) * 100,
          });
        }

        const hero1SubTitleProgress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.HERO1_SUBTITLE_START,
          ANIMATION_CONSTANTS.HERO1_SUBTITLE_END
        );
        gsap.set(hero1SubTitleRef.current, {
          opacity: hero1SubTitleProgress,
          yPercent: (1 - hero1SubTitleProgress) * 10,
          xPercent: (1 - hero1SubTitleProgress) * 20,
          skewX: (1 - hero1SubTitleProgress) * -25,
        });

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

        if (hero2_3Ref.current) {
          if (hero2_2Progress === 0) {
            hero2_3Ref.current.style.visibility = "hidden";
          } else {
            hero2_3Ref.current.style.visibility = "visible";
          }
        }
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
        for (const [index, el] of hero3TextRef.current.entries()) {
          const hero3TextProgress = calculateAnimationProgress(
            progress,
            ANIMATION_CONSTANTS.HERO3_TEXT_START + index * 0.01,
            ANIMATION_CONSTANTS.HERO3_TEXT_END + index * 0.01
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
  }, []);
  return (
    <section
      id="hero"
      className="relative"
      ref={heroRef}
      aria-labelledby="hero-title"
    >
      {/* hero最初 */}
      <div className="h-[200vh] relative">
        <div className="sticky top-0 h-screen contain-paint">
          {/* hero */}
          <div className="wrapper grid-wrapper h-full">
            {/* hero-title */}
            <p
              ref={heroTitleWrapperRef}
              className="relative col-span-full row-start-4 row-span-4 grid items-center justify-center"
            >
              <span
                ref={(el) => {
                  pageLoadingAnimationRefs.current[0] = el!;
                }}
                className="block font-serif text-4xl-en leading-none text-center"
              >
                Welcome to my
              </span>
              <span
                ref={heroTitleRef}
                role="text"
                className="flex items-end font-serif italic text-[16.3vw] leading-none text-center font-bold text-accent [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]"
                id="hero-title"
              >
                PORTFOLIO
              </span>
              <span
                ref={(el) => {
                  pageLoadingAnimationRefs.current[1] = el!;
                }}
                className="block absolute top-full font-serif w-full text-right text-2xl-en leading-none"
              >
                2025
              </span>
            </p>

            {/* hero-text */}
            <div
              ref={heroTextRef}
              className="col-span-full self-end -row-end-1 flex justify-between items-end"
            >
              <p className="grid up-move-target">
                <span
                  ref={(el) => {
                    pageLoadingAnimationRefs.current[2] = el!;
                  }}
                  className="font-serif italic"
                >
                  My name is
                </span>
                <span
                  ref={(el) => {
                    pageLoadingAnimationRefs.current[3] = el!;
                  }}
                  className="text-4xl font-bold"
                >
                  福沢コウ
                </span>
                <span
                  ref={(el) => {
                    pageLoadingAnimationRefs.current[4] = el!;
                  }}
                  className="font-bold text-4xl-en leading-none"
                >
                  KOH FUKUZAWA
                </span>
              </p>
              <div
                ref={(el) => {
                  pageLoadingAnimationRefs.current[5] = el!;
                }}
                className="flex items-center gap-2"
              >
                <div className="rounded-full grid place-items-center up-move-target">
                  <div className="w-0.5 sm:w-1 h-2 bg-foreground rounded-full animate-bounce"></div>
                </div>
                <p className="font-serif text-2xl-en leading-none up-move-target">
                  Scroll
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* hero1 */}
      <div
        ref={hero1Ref}
        className="h-[600vh] relative mask-feed-to-right contain-paint"
      >
        <div className="sticky top-0 h-screen wrapper grid content-center py-8 justify-center">
          <hgroup className="relative">
            <h2
              ref={hero1SubTitleRef}
              className="absolute bottom-2 right-2 font-bold text-4xl flex items-center gap-2"
              id="hero2-title"
            >
              <span className="inline-block w-8 h-1 bg-foreground"></span>
              制作哲学
            </h2>
            <div
              role="text"
              ref={hero1TitleRef}
              className="font-serif text-8xl-en flex flex-col"
            >
              <span>
                the <span className="italic text-accent">Philosophy</span>
              </span>
              <span>of mine</span>
            </div>
          </hgroup>
          <p role="text" ref={hero1TextRef} className="col-span-full mt-8">
            AI時代に突入し、「エンジニア不要論」が話題になることも少なくありません。
            <br />
            しかし私はそのような風潮に流されず、
            <span className="font-bold">自分にしか生み出せない価値</span>
            が出せるまで勉強を続けたいと思っています。
            <br />
            効率や自動化が進む時代だからこそ、創造性・表現力・ユーザー体験へのこだわりが一層重要になる。
            <br />
            その軸をぶらさずに、技術を深く探求し、成果物に反映させていきます。
          </p>
        </div>
      </div>

      {/* hero-2 */}
      <section
        ref={hero2Ref}
        className="h-[900vh] relative contain-paint"
        aria-labelledby="hero2-title"
      >
        <div className="sticky top-0 h-screen wrapper grid-wrapper">
          <section
            ref={hero2_1Ref}
            className="absolute hero2__anim col-span-5 col-start-2 row-start-3 row-span-full font-serif text-4xl-jp-serif mask-left-to-right"
          >
            <h3 className="text-center font-medium">
              動きとデザインで
              <br />
              引き込ませるWeb制作
            </h3>
          </section>
          <section
            ref={hero2_2Ref}
            className="absolute hero2__anim col-span-5 col-end-13 row-start-10 row-span-full font-serif text-4xl-jp-serif mask-left-to-right"
          >
            <h3 className="text-center font-medium">
              モダン技術を活用し、
              <br />
              AIでは作れない体験を目指す
            </h3>
          </section>
          <div
            ref={hero2_3Ref}
            className="mask-left-to-right col-span-full row-span-full grid grid-cols-subgrid pb-12"
          >
            {HERO_2_TEXT.map((item, index) => (
              <section
                key={index}
                className={`col-span-4 col-start-${index * 4 + 1} self-end`}
              >
                <h3 className="text-4xl-jp-serif font-serif mb-4 text-center font-medium">
                  {item.title.map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < item.title.length - 1 && <br />}
                    </span>
                  ))}
                </h3>
                <ul className="w-fit mx-auto text-center text-textgray">
                  {item.text.map((text, index) => (
                    <li key={index}>
                      {Array.isArray(text)
                        ? text.map((line, i) => (
                            <span key={i}>
                              {line}
                              {i < text.length - 1 && <br />}
                            </span>
                          ))
                        : text}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* hero-3 */}
      <div className="h-[525vh] relative contain-paint">
        <div
          ref={hero3Ref}
          className="sticky top-0 h-screen wrapper py-8 pb-12 grid mask-left-to-right"
        >
          <div className="self-end up-move-target">
            <p className="italic text-accent font-bold font-serif text-4xl-en">
              To be...
            </p>
            <ul className="text-4xl-en font-bold">
              <li className="overflow-hidden">
                <span
                  ref={(el) => {
                    hero3TextRef.current[0] = el!;
                  }}
                  className="block mask-left-to-right"
                >
                  <span>Frontend</span> Engineer
                </span>
              </li>
              <li className="overflow-hidden">
                <span
                  ref={(el) => {
                    hero3TextRef.current[1] = el!;
                  }}
                  className="block mask-left-to-right"
                >
                  <span>Creative</span> Developer
                </span>
              </li>
              <li className="overflow-hidden">
                <span
                  ref={(el) => {
                    hero3TextRef.current[2] = el!;
                  }}
                  className="block mask-left-to-right"
                >
                  Interactive <span>Web</span> Engineer
                </span>
              </li>
              <li className="overflow-hidden">
                <span
                  ref={(el) => {
                    hero3TextRef.current[3] = el!;
                  }}
                  className="block mask-left-to-right"
                >
                  <span>WebGL / Shader</span> Developer
                </span>
              </li>
              <li className="overflow-hidden">
                <span
                  ref={(el) => {
                    hero3TextRef.current[4] = el!;
                  }}
                  className="block mask-left-to-right"
                >
                  <span>Freelance</span> Frontend Developer
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Hero);
