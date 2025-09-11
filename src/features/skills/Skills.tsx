"use client";

import { useParticleStore, useStore } from "@/store/store";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import { useGSAP } from "@gsap/react";
import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { memo, Suspense, useRef } from "react";
import ParticleScene from "./components/ParticleScene";
import { SplitText } from "gsap/SplitText";

const MemolizedParticleScene = memo(ParticleScene);

export default function Skills({ sceneNumber }: { sceneNumber: number }) {
  console.log("skills");
  // base
  const skillsRef = useRef<HTMLDivElement>(null!);
  const temp = useRef(0);
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const setSkillsProgress = useStore((state) => state.setSkillsProgress);

  // skills
  const skillsListRef = useRef<HTMLUListElement>(null!);
  const skillsListItemRef = useRef<HTMLButtonElement[]>([]);
  const skillsIntroduceRef = useRef<HTMLElement[]>([]);
  const currentSkill = useRef<number | null>(null);

  const setHoveringSkill = useStore((state) => state.setHoveringSkill);
  const setFocusingSkill = useStore((state) => state.setFocusingSkill);

  // title
  const skillsTitleRef = useRef<HTMLHeadingElement>(null);

  // 右の説明文
  const skillsDescriptionRef = useRef<HTMLDivElement>(null);

  //  右の説明文閉じるボタン
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // アニメーション中かどうか
  const isAnimating = useRef(false);

  const startProgress = useParticleStore((state) => state.startProgress);

  // プログレスバー
  const skillsMainProgressBarRef = useRef<HTMLDivElement>(null);

  // リストの左の◯
  const skillsListCircleRef = useRef<HTMLDivElement>(null);
  const activeCircleNumber = useRef<number>(0);

  // cover
  const hgroupRef = useRef<HTMLDivElement>(null);

  useGSAP((_, contextSafe) => {
    if (!contextSafe) return;

    // 初期化
    gsap.set(skillsDescriptionRef.current, {
      autoAlpha: 0,
    });
    const title = SplitText.create(skillsTitleRef.current, {
      type: "chars",
    });
    gsap.set(title.chars, {
      opacity: 0,
      yPercent: 100,
      skewX: -15,
      transformOrigin: "left bottom",
    });

    // cover 初期化
    gsap.set(hgroupRef.current, {
      "--progress": 1,
    });

    // 説明テキストアニメーション
    const toggleDescription = contextSafe((isOpen: boolean) => {
      gsap.to(skillsDescriptionRef.current, {
        autoAlpha: isOpen ? 1 : 0,
      });
    });

    // 説明テキスト閉じるボタンクリックイベント
    const onClickCloseButton = contextSafe(() => {
      toggleDescription(false);
      CircleMove(0);
      activeCircleNumber.current = 0;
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
      activeCircleNumber.current = number + 1;
      startProgress(number + 1);
      setFocusingSkill(
        number === 0
          ? "html"
          : number === 1
          ? "css"
          : number === 2
          ? "ts"
          : number === 3
          ? "react"
          : number === 4
          ? "webgl"
          : number === 5
          ? "house"
          : number === 6
          ? "hobby"
          : number === 7
          ? "baseballBat"
          : number === 8
          ? "table"
          : null
      );

      toggleDescription(true);

      // スキルのテキスト アニメーション
      if (currentSkill.current !== null) {
        gsap.to(skillsIntroduceRef.current[currentSkill.current], {
          "--progress": 1,
          onComplete: () => {
            skillsIntroduceRef.current.forEach((el, index) => {
              if (index === number) return;
              gsap.set(el, {
                "--progress": 0,
              });
            });
          },
        });
      }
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

    // リストの左の◯
    const CircleMove = contextSafe((number: number) => {
      gsap.to(skillsListCircleRef.current, {
        top: `${number * 10 + (7 - number)}%`,
        duration: 0.3,
        ease: "back.out(1)",
      });
    });
    // 7 16 25

    skillsListItemRef.current.forEach((el, index) => {
      el.addEventListener("mouseenter", () => CircleMove(index + 1));
    });
    skillsListRef.current.addEventListener("mouseleave", () =>
      CircleMove(activeCircleNumber.current)
    );

    ScrollTrigger.create({
      trigger: skillsRef.current,
      start: "top bottom",
      end: "bottom bottom",
      fastScrollEnd: true,
      preventOverlaps: true,
      onUpdate: ({ progress }) => {
        setSkillsProgress(progress);

        if (
          (progress < 0.4 && currentSkill.current !== null) ||
          (progress > 0.8 && currentSkill.current !== null)
        ) {
          onClickCloseButton();
        }
        // title
        for (const [index, char] of title.chars.entries()) {
          const titleProgress = calculateAnimationProgress(
            progress,
            0.25 + index * 0.004,
            0.35 + index * 0.004
          );
          gsap.set(char, {
            opacity: titleProgress,
            yPercent: (1 - titleProgress) * 100,
            skewX: (1 - titleProgress) * -15,
          });
        }
        //  progress bar
        const skillsMainProgress = calculateAnimationProgress(
          progress,
          0.4,
          0.8
        );
        gsap.set(skillsMainProgressBarRef.current, {
          width: skillsMainProgress * 100 + "%",
        });

        // list
        const skillsListProgress = calculateAnimationProgress(
          progress,
          0.32,
          0.4
        );

        // cover
        const coverProgress = calculateAnimationProgress(progress, 1, 0.9);
        gsap.set(skillsListRef.current, {
          "--progress": Math.min(coverProgress, skillsListProgress),
        });
        gsap.set(hgroupRef.current, {
          "--progress": coverProgress,
        });

        // SceneProgress更新
        const skillsProgress = calculateAnimationProgress(progress, 0.8, 1);
        if (skillsProgress !== temp.current) {
          setSceneProgress(skillsProgress + sceneNumber);
        }
        temp.current = skillsProgress;
      },
    });

    return () => {
      skillsListItemRef.current.forEach((el, index) => {
        el.removeEventListener("click", () => onClickSkillsList(index));

        el.removeEventListener("mouseenter", () => CircleMove(index + 1));
      });

      skillsListRef.current.removeEventListener("mouseleave", () =>
        CircleMove(activeCircleNumber.current)
      );

      closeButtonRef.current?.removeEventListener("click", onClickCloseButton);
    };
  }, []);
  return (
    <section
      ref={skillsRef}
      className="h-[400vh] relative contain-paint"
      aria-labelledby="skills-title"
    >
      <div className="sticky top-0 h-screen wrapper grid grid-cols-12 py-8">
        <hgroup
          ref={hgroupRef}
          className="col-span-full col-start-1 w-fit mask-left-to-right"
        >
          <h2
            ref={skillsTitleRef}
            id="skills-title"
            className="font-serif text-8xl-en italic py-2 overflow-y-clip"
          >
            Skills
          </h2>
          <div ref={skillsMainProgressBarRef} className="h-2 bg-accent"></div>
        </hgroup>
        <ul
          ref={skillsListRef}
          className="relative w-max self-end text-2xl font-medium mask-left-to-right py-4 -mb-4 pl-6"
        >
          <li className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path d="M15 11a1 1 0 0 0 1 1h2.939a1 1 0 0 1 .75 1.811l-6.835 6.836a1.207 1.207 0 0 1-1.707 0L4.31 13.81a1 1 0 0 1 .75-1.811H8a1 1 0 0 0 1-1V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1z" />
            </svg>
            <span>Click</span>
          </li>
          <li>
            <button
              ref={(el) => {
                skillsListItemRef.current[0] = el!;
              }}
              onMouseEnter={() => setHoveringSkill("html")}
              onMouseLeave={() => setHoveringSkill(null)}
              className="cursor-pointer block w-full text-left"
            >
              HTML
            </button>
          </li>
          <li>
            <button
              ref={(el) => {
                skillsListItemRef.current[1] = el!;
              }}
              onMouseEnter={() => setHoveringSkill("css")}
              onMouseLeave={() => setHoveringSkill(null)}
              className="cursor-pointer block w-full text-left"
            >
              CSS
            </button>
          </li>
          <li>
            <button
              ref={(el) => {
                skillsListItemRef.current[2] = el!;
              }}
              onMouseEnter={() => setHoveringSkill("ts")}
              onMouseLeave={() => setHoveringSkill(null)}
              className="cursor-pointer block w-full text-left"
            >
              TypeScript
            </button>
          </li>
          <li>
            <button
              ref={(el) => {
                skillsListItemRef.current[3] = el!;
              }}
              onMouseEnter={() => setHoveringSkill("react")}
              onMouseLeave={() => setHoveringSkill(null)}
              className="cursor-pointer block w-full text-left"
            >
              React / Next.js
            </button>
          </li>
          <li>
            <button
              ref={(el) => {
                skillsListItemRef.current[4] = el!;
              }}
              onMouseEnter={() => setHoveringSkill("webgl")}
              onMouseLeave={() => setHoveringSkill(null)}
              className="cursor-pointer block w-full text-left"
            >
              3D / アニメーション
            </button>
          </li>
          <li>
            <button
              ref={(el) => {
                skillsListItemRef.current[5] = el!;
              }}
              onMouseEnter={() => setHoveringSkill("house")}
              onMouseLeave={() => setHoveringSkill(null)}
              className="cursor-pointer block w-full text-left"
            >
              家のモデル
            </button>
          </li>
          <li>
            <button
              ref={(el) => {
                skillsListItemRef.current[6] = el!;
              }}
              onMouseEnter={() => setHoveringSkill("hobby")}
              onMouseLeave={() => setHoveringSkill(null)}
              className="cursor-pointer block w-full text-left"
            >
              趣味
            </button>
          </li>
          <li>
            <button
              ref={(el) => {
                skillsListItemRef.current[7] = el!;
              }}
              onMouseEnter={() => setHoveringSkill("baseballBat")}
              onMouseLeave={() => setHoveringSkill(null)}
              className="cursor-pointer block w-full text-left"
            >
              野球バット
            </button>
          </li>
          <li>
            <button
              ref={(el) => {
                skillsListItemRef.current[8] = el!;
              }}
              onMouseEnter={() => setHoveringSkill("table")}
              onMouseLeave={() => setHoveringSkill(null)}
              className="cursor-pointer block w-full text-left"
            >
              テーブルの上
            </button>
          </li>
          <div
            ref={skillsListCircleRef}
            className="absolute left-0 w-4 h-4 rounded-full bg-accent top-[7%]"
          ></div>
        </ul>
        <div className="col-span-4 col-start-9 self-end">
          <div
            ref={skillsDescriptionRef}
            className="bg-background/50 backdrop-blur-2xl relative rounded-2xl border border-amber-950 p-8"
          >
            <div>
              <button ref={closeButtonRef} className="cursor-pointer">
                ← Back
              </button>
            </div>
            <div className="w-full overflow-hidden cursor-grab">
              <Canvas camera={{ fov: 60 }}>
                <Suspense>
                  <MemolizedParticleScene />
                </Suspense>
              </Canvas>
            </div>
            <div className="relative grid">
              <section
                ref={(el) => {
                  skillsIntroduceRef.current[0] = el!;
                }}
                className="mask-feed-to-right col-start-1 row-start-1"
              >
                <div className="mask-left-to-right">
                  <hgroup className="mb-4">
                    <h3 className="text-2xl font-medium">HTML</h3>
                    <p className="text-xs text-text">
                      アクセシビリティ 内部SEO PHP EJS
                    </p>
                  </hgroup>
                  <p className="flex flex-col gap-2">
                    <span>
                      2023年、手に職つけたい一心で適当に手に取ったのがWebデザインの本で、勉強をはじめました。
                    </span>
                    <span>
                      タグ・要素は本当に適切か、アクセシブルか、最適なマークアップとは何か。
                    </span>
                    <span>みやすさと保守性は大丈夫か。など考えています。</span>
                    <span>エビスコムさんから出ている書籍が好きです。</span>
                  </p>
                </div>
              </section>
              <section
                ref={(el) => {
                  skillsIntroduceRef.current[1] = el!;
                }}
                className="mask-feed-to-right col-start-1 row-start-1"
              >
                <div className="mask-left-to-right">
                  <hgroup className="mb-4">
                    <h3 className="text-2xl font-medium">CSS</h3>
                    <p className="text-xs text-text">
                      CSS設計 SCSS CSSModules TailwindCSS
                    </p>
                  </hgroup>
                  <p className="flex flex-col gap-2">
                    <span>
                      より短い記述で実現できないかなあと考えるのが楽しいです。
                    </span>
                    <span>
                      技術評論社の「CSS設計完全ガイド」を読まずにwebで仕事はできないと思っています。
                    </span>
                    <span>
                      CSSでできることが多くなっていて、新しい情報をみると毎回驚きがあります。
                    </span>
                    実はTailwindCSSのようなユーティリティーファーストな設計よりも、生のCSS
                    が好き。
                  </p>
                </div>
              </section>
              <section
                ref={(el) => {
                  skillsIntroduceRef.current[2] = el!;
                }}
                className="mask-feed-to-right col-start-1 row-start-1"
              >
                <div className="mask-left-to-right">
                  <hgroup className="mb-4">
                    <h3 className="text-2xl font-medium">
                      JavaScript / TypeScript
                    </h3>
                    <p className="text-xs text-text">
                      JavaScript TypeScript Node.js Express
                    </p>
                  </hgroup>
                  <p className="flex flex-col gap-2">
                    <span>
                      webといえばJavaScript。初めて触ったプログラミング言語で大好き。より深く理解して探求したいと思っています。
                    </span>
                    <span>
                      TypeScriptをきっちり学習していたはずですが、普段TypeScriptの難しい面を使うことがなく、少し後悔しています。
                    </span>
                  </p>
                </div>
              </section>
              <section
                ref={(el) => {
                  skillsIntroduceRef.current[3] = el!;
                }}
                className="mask-feed-to-right col-start-1 row-start-1"
              >
                <div className="mask-left-to-right">
                  <hgroup className="mb-4">
                    <h3 className="text-2xl font-medium">React / Next.js</h3>
                    <p className="text-xs text-text">
                      React Next.js microCMS Prisma
                    </p>
                  </hgroup>
                  <p className="flex flex-col gap-2">
                    <span>
                      新しい技術を学ぶ際はフレームワークやライブラリなしで学び、前職でも使わなかったため、実は何回か学び直しをしています。
                    </span>
                    <span>
                      その便利さとパフォーマンスの高さに毎回感動しています。
                    </span>
                    <span>
                      書籍やUDEMYで勉強していましたが、海外のYouTubeが一番解説も実例も豊富ということが最近わかりました。
                    </span>
                  </p>
                </div>
              </section>
              <section
                ref={(el) => {
                  skillsIntroduceRef.current[4] = el!;
                }}
                className="mask-feed-to-right col-start-1 row-start-1"
              >
                <div className="mask-left-to-right">
                  <hgroup className="mb-4">
                    <h3 className="text-2xl font-medium">
                      3D表現 / アニメーション
                    </h3>
                    <p className="text-xs text-text">
                      WebGL Three.js GSAP react-three-fiber
                    </p>
                  </hgroup>
                  <p className="flex flex-col gap-2">
                    <span>
                      Webの勉強を初めてからすぐ、アワードサイトを見て動きや3D表現に強い憧れを感じ、アニメーション、WebGLの習得を目標にしていました。
                    </span>
                    <span>
                      GSAPでアニメーションを実現しています。私が勉強を始めた数日後にすべてのプラグインと商用利用が可能になり、運が良いなと思いました。
                    </span>
                    <span>
                      シェーダーをより深く理解し、多彩な複雑な3D表現ができるようになりたいと思っています。
                    </span>
                  </p>
                </div>
              </section>
              <section
                ref={(el) => {
                  skillsIntroduceRef.current[5] = el!;
                }}
                className="mask-feed-to-right col-start-1 row-start-1"
              >
                <div className="mask-left-to-right">
                  <hgroup className="mb-4">
                    <h3 className="text-2xl font-medium">家のモデル</h3>
                    <p className="text-xs text-text">blender</p>
                  </hgroup>
                  <p className="flex flex-col gap-2">
                    <span>
                      チュートリアルをかじった程度ですが、ベイクという機能を初めて使ったときに、その軽量さに感動し、ポートフォリオで使いたいと思いました。このモデルも1MB未満です。
                    </span>
                    <span>
                      コーディングに疲れたときにblenderの練習をするのが楽しかったのですが、やはり初心者ですので当モデルを作るのにかなり時間がかかってしまいました。
                    </span>
                    <span></span>
                  </p>
                </div>
              </section>
              <section
                ref={(el) => {
                  skillsIntroduceRef.current[6] = el!;
                }}
                className="mask-feed-to-right col-start-1 row-start-1"
              >
                <div className="mask-left-to-right">
                  <hgroup className="mb-4">
                    <h3 className="text-2xl font-medium">趣味</h3>
                    <p className="text-xs text-text">
                      映画・アニメ・なろう小説・YouTube
                    </p>
                  </hgroup>
                  <p className="flex flex-col gap-2">
                    <span>
                      最低でも月に一回は映画を見に行っています。昔から「スパイダーマン」が好きです。
                    </span>
                    <span>
                      好きなアニメは「クロスゲーム」「マリア様がみてる」です。
                    </span>
                    <span>
                      小説は好きですが、漫画はあまり見ないです。人生で一番熱中した小説は「無職転生」です。
                    </span>
                  </p>
                </div>
              </section>
              <section
                ref={(el) => {
                  skillsIntroduceRef.current[7] = el!;
                }}
                className="mask-feed-to-right col-start-1 row-start-1"
              >
                <div className="mask-left-to-right">
                  <hgroup className="mb-4">
                    <h3 className="text-2xl font-medium">野球バット?</h3>
                    <p className="text-xs text-text">
                      野球バット YouTube キャッチボール
                    </p>
                  </hgroup>
                  <p className="flex flex-col gap-2">
                    <span>
                      野球経験者ではないですが、2015年頃から大谷翔平選手の活躍を都度YouTubeで見ています。
                    </span>
                    <span>
                      毎試合見ていますが、野球について詳しく調べたことがないので、未だに野球のルールがわからないときがあります。
                    </span>
                    <span>最近はキャッチボールをしています。</span>
                  </p>
                </div>
              </section>
              <section
                ref={(el) => {
                  skillsIntroduceRef.current[8] = el!;
                }}
                className="mask-feed-to-right col-start-1 row-start-1"
              >
                <div className="mask-left-to-right">
                  <hgroup className="mb-4">
                    <h3 className="text-2xl font-medium">デスク周り</h3>
                    <p className="text-xs text-text">
                      ノートPC キーボード マウス
                    </p>
                  </hgroup>
                  <p className="flex flex-col gap-2">
                    <span>
                      Web制作を学習し始めてすぐにMacBookAirを買いました。思い返すとなかなか後先考えていない買い物でしたが、決意を固めるという意味では良かったかなと思います。
                    </span>
                    <span>
                      モデルは普通のマウスですが、普段はトラックボールマウスを使っています。
                    </span>
                    <span>
                      キーボードは小さめのサイズを使っています。カフェや図書館へ行くことが多いので重宝しています。
                    </span>
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
