"use client";

import { useParticleStore, useStore } from "@/store/store";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import { useGSAP } from "@gsap/react";
import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { memo, Suspense, useMemo, useRef } from "react";
import ParticleScene from "./components/ParticleScene";
import { SplitText } from "gsap/SplitText";

const MemolizedParticleScene = memo(ParticleScene);

// スキル名のマッピング
const SKILL_NAMES = [
  "html",
  "css",
  "ts",
  "react",
  "webgl",
  "house",
  "hobby",
  "baseballBat",
  "table",
] as const;

const SKILL_LIST = [
  {
    tag: SKILL_NAMES[0],
    itemName: "HTML",
  },
  {
    tag: SKILL_NAMES[1],
    itemName: "CSS",
  },
  {
    tag: SKILL_NAMES[2],
    itemName: "TypeScript",
  },
  {
    tag: SKILL_NAMES[3],
    itemName: "React / Next.js",
  },
  {
    tag: SKILL_NAMES[4],
    itemName: "3D / アニメーション",
  },
  {
    tag: SKILL_NAMES[5],
    itemName: "家のモデル",
  },
  {
    tag: SKILL_NAMES[6],
    itemName: "趣味",
  },
  {
    tag: SKILL_NAMES[7],
    itemName: "野球",
  },
  {
    tag: SKILL_NAMES[8],
    itemName: "デスク周り",
  },
];

function Skills({ sceneNumber }: { sceneNumber: number }) {
  // base
  const skillsRef = useRef<HTMLDivElement>(null);
  const temp = useRef(0);
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const setSkillsProgress = useStore((state) => state.setSkillsProgress);

  // list
  const skillsListRef = useRef<HTMLUListElement>(null);
  const skillsListItemRef = useRef<HTMLButtonElement[]>([]);

  // 紹介文の一つ一つ
  const skillsIntroduceRef = useRef<HTMLElement[]>([]);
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

  // アニメーション中かどうか
  const isAnimating = useRef(false);

  // 紹介文パーティクル
  const startProgress = useParticleStore((state) => state.startProgress);

  // アニメーション進行度の定数をメモ化
  const ANIMATION_CONSTANTS = useMemo(
    () =>
      ({
        // Progress bar
        BAR_FOREGROUND_START: 0.51,
        BAR_FOREGROUND_END: 0.8,
        BAR_COLOR_CHANGE_START: 0.8,
        BAR_COLOR_CHANGE_END: 0.96,

        // Title animation
        TITLE_START: 0.077,
        TITLE_END: 0.11,
        TITLE_TEXT_START: 0.11,
        TITLE_TEXT_END: 0.15,
        SUBTITLE_START: 0.13,
        SUBTITLE_END: 0.16,
        TITLE_FEED_START: 0.29,
        TITLE_FEED_END: 0.385,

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

    // 必要なrefが存在するかチェック
    if (
      !skillsTitleRef.current ||
      !titleTextRef.current ||
      !skillsSubTitleRef.current ||
      !hgroupRef.current ||
      !skillsListRef.current ||
      !skillsDescriptionRef.current
    ) {
      return;
    }

    // 初期化
    gsap.set(skillsDescriptionRef.current, {
      opacity: 0,
    });
    const title = SplitText.create(skillsTitleRef.current, {
      type: "chars",
    });
    const titleText = SplitText.create(titleTextRef.current, {
      type: "lines",
    });
    gsap.set(title.chars, {
      opacity: 0,
      xPercent: 20,
      yPercent: 100,
      skewX: -25,
      transformOrigin: "left bottom",
    });
    gsap.set(titleText.lines, {
      opacity: 0,
      yPercent: 100,
    });
    gsap.set(skillsSubTitleRef.current, {
      opacity: 0,
      yPercent: 10,
      xPercent: 20,
      skewX: -25,
      transformOrigin: "left bottom",
    });

    // 説明テキストアニメーション
    const toggleDescription = contextSafe((isOpen: boolean) => {
      gsap.to(skillsDescriptionRef.current, {
        opacity: isOpen ? 1 : 0,
      });
    });

    // 説明テキスト閉じるボタンクリックイベント
    const onClickCloseButton = contextSafe(() => {
      toggleDescription(false);
      gsap.set(
        skillsIntroduceRef.current[currentSkill.current!].querySelector(
          ".mask-left-to-right"
        ),
        {
          "--progress": 0,
        }
      );
      gsap.set(skillsIntroduceRef.current[currentSkill.current!], {
        "--progress": 0,
      });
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
        gsap.to(skillsIntroduceRef.current[currentSkill.current], {
          "--progress": 1,
          onComplete: () => {
            skillsIntroduceRef.current.forEach((el, index) => {
              if (index === number) return;
              gsap.set(el, {
                "--progress": 0,
                zIndex: -1,
              });
            });
          },
        });
      }
      // zIndex
      gsap.set(skillsIntroduceRef.current[number], {
        zIndex: 1,
      });

      // 出るテキスト
      gsap.to(
        skillsIntroduceRef.current[number].querySelector(".mask-left-to-right"),
        {
          "--progress": 1,
          onComplete: () => {
            skillsIntroduceRef.current.forEach((el, index) => {
              if (index === number) return;
              gsap.set(el.querySelector(".mask-left-to-right"), {
                "--progress": 0,
              });
            });
            currentSkill.current = number;
            isAnimating.current = false;
          },
        }
      );
    });

    skillsListItemRef.current.forEach((el, index) => {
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

        // リストクリック可能範囲外で閉じる発火
        if (
          (progress < ANIMATION_CONSTANTS.BAR_FOREGROUND_START &&
            currentSkill.current !== null) ||
          (progress > ANIMATION_CONSTANTS.BAR_FOREGROUND_END &&
            currentSkill.current !== null)
        ) {
          onClickCloseButton();
        }

        // title
        for (const [index, char] of title.chars.entries()) {
          const titleProgress = calculateAnimationProgress(
            progress,
            ANIMATION_CONSTANTS.TITLE_START + index * 0.002,
            ANIMATION_CONSTANTS.TITLE_END + index * 0.002
          );
          gsap.set(char, {
            opacity: titleProgress,
            yPercent: (1 - titleProgress) * 10,
            xPercent: (1 - titleProgress) * 20,
            skewX: (1 - titleProgress) * -25,
          });
        }

        for (const [index, line] of titleText.lines.entries()) {
          const titleTextProgress = calculateAnimationProgress(
            progress,
            ANIMATION_CONSTANTS.TITLE_TEXT_START + index * 0.004,
            ANIMATION_CONSTANTS.TITLE_TEXT_END + index * 0.004
          );
          gsap.set(line, {
            opacity: titleTextProgress,
            yPercent: (1 - titleTextProgress) * 100,
          });
        }

        const SubTitleProgress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.SUBTITLE_START,
          ANIMATION_CONSTANTS.SUBTITLE_END
        );
        gsap.set(skillsSubTitleRef.current, {
          opacity: SubTitleProgress,
          yPercent: (1 - SubTitleProgress) * 10,
          xPercent: (1 - SubTitleProgress) * 20,
          skewX: (1 - SubTitleProgress) * -25,
        });

        // title 終了
        const titleFeedProgress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.TITLE_FEED_START,
          ANIMATION_CONSTANTS.TITLE_FEED_END
        );
        gsap.set(hgroupRef.current, {
          "--progress": titleFeedProgress,
        });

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
      skillsListItemRef.current.forEach((el, index) => {
        el.removeEventListener("click", () => onClickSkillsList(index));
      });

      closeButtonRef.current?.removeEventListener("click", onClickCloseButton);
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
        <div className="sticky top-0 h-screen wrapper grid grid-cols-12 py-8 up-move-target">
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
                  ref={(el) => {
                    skillsListItemRef.current[index] = el!;
                  }}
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
                <section
                  ref={(el) => {
                    skillsIntroduceRef.current[0] = el!;
                  }}
                  className="mask-feed-to-right -z-10 col-start-1 row-start-1"
                >
                  <div className="mask-left-to-right flex flex-col h-full">
                    <hgroup>
                      <h3 className="text-2xl font-bold text-center mt-4">
                        HTML
                      </h3>
                      <p className="text-xs text-textgray text-center">
                        アクセシビリティ 内部SEO PHP EJS
                      </p>
                    </hgroup>
                    <p className="flex flex-col gap-2 my-4">
                      <span>
                        タグ・要素の使い方は本当に適切か、アクセシブルであるか、最適なマークアップとは何かを常に考えています。
                      </span>
                      <span>
                        チームで開発をしていたため、みやすさや保守性の高さも意識し、「誰にとっても扱いやすいコード」を心がけています。
                      </span>
                    </p>
                    <div className="flex justify-center py-4 mt-auto text-textgray text-xs">
                      <button
                        onMouseEnter={() => setHoveringSkill("table")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[8].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span className="mr-2 italic font-serif">&larr;</span>
                        <span>デスク周り</span>
                      </button>
                      <span className="inline-block h-6 w-[0.5px] bg-textgray"></span>
                      <button
                        onMouseEnter={() => setHoveringSkill("css")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[1].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span>CSS</span>
                        <span className="ml-2 italic font-serif">&rarr;</span>
                      </button>
                    </div>
                  </div>
                </section>
                <section
                  ref={(el) => {
                    skillsIntroduceRef.current[1] = el!;
                  }}
                  className="mask-feed-to-right -z-10 col-start-1 row-start-1"
                >
                  <div className="mask-left-to-right flex flex-col h-full">
                    <hgroup>
                      <h3 className="text-2xl font-bold text-center mt-4">
                        CSS
                      </h3>
                      <p className="text-xs text-textgray text-center">
                        CSS設計 SCSS CSSModules TailwindCSS
                      </p>
                    </hgroup>
                    <p className="flex flex-col gap-2 my-4">
                      <span>
                        より短い記述で実現できないかなあと考えるのが楽しいです。前職では古い書き方に触れることが多く、CSSの進化に遅れると非効率的な書き方を続けることになると感じています。
                      </span>
                      <span>
                        技術評論社「CSS設計完全ガイド」を読まずにwebで仕事はできないと考えています。
                      </span>
                    </p>
                    <div className="flex justify-center py-4 mt-auto text-textgray text-xs">
                      <button
                        onMouseEnter={() => setHoveringSkill("html")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[0].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span className="mr-2 italic font-serif">&larr;</span>
                        <span>HTML</span>
                      </button>
                      <span className="inline-block h-6 w-[0.5px] bg-textgray"></span>
                      <button
                        onMouseEnter={() => setHoveringSkill("ts")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[2].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span>TypeScript</span>
                        <span className="ml-2 italic font-serif">&rarr;</span>
                      </button>
                    </div>
                  </div>
                </section>
                <section
                  ref={(el) => {
                    skillsIntroduceRef.current[2] = el!;
                  }}
                  className="mask-feed-to-right -z-10 col-start-1 row-start-1"
                >
                  <div className="mask-left-to-right flex flex-col h-full">
                    <hgroup>
                      <h3 className="text-2xl font-bold text-center mt-4">
                        JavaScript / TypeScript
                      </h3>
                      <p className="text-xs text-textgray text-center">
                        JavaScript TypeScript Node.js Express
                      </p>
                    </hgroup>
                    <p className="flex flex-col gap-2 my-4">
                      <span>
                        web上で様々なことを実現でき、大好きです。今後もさらに理解を深め探求したいと思っています。
                      </span>
                      <span>
                        オブジェクト指向に取り組んだり、クリーンコードを意識してから、コードを書くことがさらに楽しくなりました。
                      </span>
                    </p>
                    <div className="flex justify-center py-4 mt-auto text-textgray text-xs">
                      <button
                        onMouseEnter={() => setHoveringSkill("css")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[1].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span className="mr-2 italic font-serif">&larr;</span>
                        <span>CSS</span>
                      </button>
                      <span className="inline-block h-6 w-[0.5px] bg-textgray"></span>
                      <button
                        onMouseEnter={() => setHoveringSkill("react")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[3].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span>React / Next.js</span>
                        <span className="ml-2 italic font-serif">&rarr;</span>
                      </button>
                    </div>
                  </div>
                </section>
                <section
                  ref={(el) => {
                    skillsIntroduceRef.current[3] = el!;
                  }}
                  className="mask-feed-to-right -z-10 col-start-1 row-start-1"
                >
                  <div className="mask-left-to-right flex flex-col h-full">
                    <hgroup>
                      <h3 className="text-2xl font-bold text-center mt-4">
                        React / Next.js
                      </h3>
                      <p className="text-xs text-textgray text-center">
                        React Next.js microCMS Prisma
                      </p>
                    </hgroup>
                    <p className="flex flex-col gap-2 my-4">
                      <span>
                        新しい技術を学ぶ際はフレームワークやライブラリを使わないため、何度か学び直しをしていますが、その便利さに毎回驚かされています。
                      </span>
                      <span>
                        書籍やUDEMYを中心に勉強していましたが、最近は海外のYouTubeが解説・実例ともに豊富であることに気づきました。
                      </span>
                    </p>
                    <div className="flex justify-center py-4 mt-auto text-textgray text-xs">
                      <button
                        onMouseEnter={() => setHoveringSkill("ts")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[2].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span className="mr-2 italic font-serif">&larr;</span>
                        <span>TypeScript</span>
                      </button>
                      <span className="inline-block h-6 w-[0.5px] bg-textgray"></span>
                      <button
                        onMouseEnter={() => setHoveringSkill("webgl")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[4].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span>3D / Animation</span>
                        <span className="ml-2 italic font-serif">&rarr;</span>
                      </button>
                    </div>
                  </div>
                </section>
                <section
                  ref={(el) => {
                    skillsIntroduceRef.current[4] = el!;
                  }}
                  className="mask-feed-to-right -z-10 col-start-1 row-start-1"
                >
                  <div className="mask-left-to-right flex flex-col h-full">
                    <hgroup>
                      <h3 className="text-2xl font-bold text-center mt-4">
                        3D表現 / アニメーション
                      </h3>
                      <p className="text-xs text-textgray text-center">
                        WebGL Three.js GSAP react-three-fiber
                      </p>
                    </hgroup>
                    <p className="flex flex-col gap-2 my-4">
                      <span>
                        アワードサイトを見てから、これらの技術の習得に強い関心を持ち始めました。
                      </span>
                      <span>
                        まだまだ学習中ではありますが、シェーダーをより深く理解し、複雑で多彩な3D表現が実装できるようになることを目標とし、継続的に挑戦していきます。
                      </span>
                    </p>
                    <div className="flex justify-center py-4 mt-auto text-textgray text-xs">
                      <button
                        onMouseEnter={() => setHoveringSkill("react")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[3].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span className="mr-2 italic font-serif">&larr;</span>
                        <span>React / Next.js</span>
                      </button>
                      <span className="inline-block h-6 w-[0.5px] bg-textgray"></span>
                      <button
                        onMouseEnter={() => setHoveringSkill("house")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[5].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span>家のモデル</span>
                        <span className="ml-2 italic font-serif">&rarr;</span>
                      </button>
                    </div>
                  </div>
                </section>
                <section
                  ref={(el) => {
                    skillsIntroduceRef.current[5] = el!;
                  }}
                  className="mask-feed-to-right -z-10 col-start-1 row-start-1"
                >
                  <div className="mask-left-to-right flex flex-col h-full">
                    <hgroup>
                      <h3 className="text-2xl font-bold text-center mt-4">
                        家のモデル
                      </h3>
                      <p className="text-xs text-textgray text-center">
                        Blender
                      </p>
                    </hgroup>
                    <p className="flex flex-col gap-2 my-4">
                      <span>
                        Blenderはチュートリアル程度の経験しかありませんが、ベイク機能の軽量さに感動し、「ぜひポートフォリオに活かしたい」と思い、このミニ家モデルを制作しました。このモデル自体も1MB未満に収めており、Web上での軽快な表示を意識しています。
                      </span>
                    </p>
                    <div className="flex justify-center py-4 mt-auto text-textgray text-xs">
                      <button
                        onMouseEnter={() => setHoveringSkill("webgl")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[4].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span className="mr-2 italic font-serif">&larr;</span>
                        <span>3D / Animation</span>
                      </button>
                      <span className="inline-block h-6 w-[0.5px] bg-textgray"></span>
                      <button
                        onMouseEnter={() => setHoveringSkill("hobby")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[6].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span>趣味</span>
                        <span className="ml-2 italic font-serif">&rarr;</span>
                      </button>
                    </div>
                  </div>
                </section>
                <section
                  ref={(el) => {
                    skillsIntroduceRef.current[6] = el!;
                  }}
                  className="mask-feed-to-right -z-10 col-start-1 row-start-1"
                >
                  <div className="mask-left-to-right flex flex-col h-full">
                    <hgroup>
                      <h3 className="text-2xl font-bold text-center mt-4">
                        趣味
                      </h3>
                      <p className="text-xs text-textgray text-center">
                        映画・アニメ・小説家になろう・配信者・温泉
                      </p>
                    </hgroup>
                    <p className="flex flex-col gap-2 my-4">
                      <span>
                        インドア派です。映画や温泉に行くときは必ず「人が少ない」ことが条件です。
                      </span>
                      <span>
                        月に2回ほど映画館に足を運びます。1本の作品にじっくり向き合う時間をリフレッシュにしています。
                      </span>
                    </p>
                    <div className="flex justify-center py-4 mt-auto text-textgray text-xs">
                      <button
                        onMouseEnter={() => setHoveringSkill("house")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[5].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span className="mr-2 italic font-serif">&larr;</span>
                        <span>家のモデル</span>
                      </button>
                      <span className="inline-block h-6 w-[0.5px] bg-textgray"></span>
                      <button
                        onMouseEnter={() => setHoveringSkill("baseballBat")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[7].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span>野球</span>
                        <span className="ml-2 italic font-serif">&rarr;</span>
                      </button>
                    </div>
                  </div>
                </section>
                <section
                  ref={(el) => {
                    skillsIntroduceRef.current[7] = el!;
                  }}
                  className="mask-feed-to-right -z-10 col-start-1 row-start-1"
                >
                  <div className="mask-left-to-right flex flex-col h-full">
                    <hgroup>
                      <h3 className="text-2xl font-bold text-center mt-4">
                        野球
                      </h3>
                      <p className="text-xs text-textgray text-center">
                        野球バット YouTube キャッチボール
                      </p>
                    </hgroup>
                    <p className="flex flex-col gap-2 my-4">
                      <span>
                        野球経験者ではないですが、2015年頃から大谷翔平選手の活躍を毎度YouTubeで見ています。
                      </span>
                      <span>
                        最近はキャッチボールをしてバッティングセンターに行った後、温泉で汗を流しています。
                      </span>
                    </p>
                    <div className="flex justify-center py-4 mt-auto text-textgray text-xs">
                      <button
                        onMouseEnter={() => setHoveringSkill("hobby")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[6].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span className="mr-2 italic font-serif">&larr;</span>
                        <span>趣味</span>
                      </button>
                      <span className="inline-block h-6 w-[0.5px] bg-textgray"></span>
                      <button
                        onMouseEnter={() => setHoveringSkill("table")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[8].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span>デスク周り</span>
                        <span className="ml-2 italic font-serif">&rarr;</span>
                      </button>
                    </div>
                  </div>
                </section>
                <section
                  ref={(el) => {
                    skillsIntroduceRef.current[8] = el!;
                  }}
                  className="mask-feed-to-right -z-10 col-start-1 row-start-1"
                >
                  <div className="mask-left-to-right flex flex-col h-full">
                    <hgroup>
                      <h3 className="text-2xl font-bold text-center mt-4">
                        デスク周り
                      </h3>
                      <p className="text-xs text-textgray text-center">
                        ノートPC キーボード マウス
                      </p>
                    </hgroup>
                    <p className="flex flex-col gap-2 my-4">
                      <span>
                        Web制作を学習し始めてすぐ、思い切ってMacBookAirを買いました。振り返ると後先を考えない買い物でしたが、決意を形にできた良い選択だったと思います。
                      </span>
                      <span>
                        カフェや図書館へ持ち運ぶので、キーボードはコンパクトなものを使っています。
                      </span>
                    </p>
                    <div className="flex justify-center py-4 mt-auto text-textgray text-xs">
                      <button
                        onMouseEnter={() => setHoveringSkill("baseballBat")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[7].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span className="mr-2 italic font-serif">&larr;</span>
                        <span>野球</span>
                      </button>
                      <span className="inline-block h-6 w-[0.5px] bg-textgray"></span>
                      <button
                        onMouseEnter={() => setHoveringSkill("html")}
                        onMouseLeave={() => setHoveringSkill(null)}
                        onClick={() => skillsListItemRef.current[0].click()}
                        className="flex-1 flex items-center justify-evenly leading-none cursor-pointer hover:italic hover:foreground transition-colors"
                      >
                        <span>HTML</span>
                        <span className="ml-2 italic font-serif">&rarr;</span>
                      </button>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Skills);
