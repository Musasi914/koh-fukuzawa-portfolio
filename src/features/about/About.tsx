"use client";

import { useStore } from "@/store/store";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { memo, useMemo, useRef } from "react";
import { useProgressBar } from "@/features/progressBar/hooks/useProgressBar";
import { PROGRESS_BAR_CONFIGS } from "@/features/progressBar/constants/progressBarConfigs";
import { useTitleAnimation } from "@/features/titleAnimation/hooks/useTitleAnimation";
import {
  TITLE_ANIMATION_CONFIGS,
  TITLE_ANIMATION_CONSTANTS,
} from "@/features/titleAnimation/constants/titleAnimationConfigs";
gsap.registerPlugin(ScrollTrigger, SplitText);

function About({ sceneNumber }: { sceneNumber: number }) {
  // base
  const aboutRef = useRef<HTMLDivElement>(null);
  const temp = useRef(0);
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const setAboutProgress = useStore((state) => state.setAboutProgress);

  // プログレスバー管理
  const { updateProgressBar } = useProgressBar(PROGRESS_BAR_CONFIGS.ABOUT);

  // animation title
  const aboutTitleRef = useRef<HTMLHeadingElement>(null);
  const aboutTextRef = useRef<HTMLParagraphElement>(null);
  const aboutSubTitleRef = useRef<HTMLParagraphElement>(null);
  const aboutHgroupRef = useRef<HTMLDivElement>(null);

  // タイトルアニメーション管理
  const { initializeTitleAnimation, updateTitleAnimation, cleanup } =
    useTitleAnimation(
      TITLE_ANIMATION_CONFIGS.ABOUT,
      {
        titleRef: aboutTitleRef,
        titleTextRef: aboutTextRef,
        subtitleRef: aboutSubTitleRef,
        hgroupRef: aboutHgroupRef,
      },
      TITLE_ANIMATION_CONSTANTS.ABOUT
    );

  // animation about
  const mainText1Ref = useRef<HTMLParagraphElement>(null);
  const mainText2Ref = useRef<HTMLParagraphElement>(null);
  const mainText3Ref = useRef<HTMLParagraphElement>(null);

  const about1ShowRef = useRef<HTMLDivElement>(null);
  const about1FeedRef = useRef<HTMLDivElement>(null);
  const about2ShowRef = useRef<HTMLDivElement>(null);
  const about2FeedRef = useRef<HTMLDivElement>(null);
  const about3Ref = useRef<HTMLDivElement>(null);
  const about4Ref = useRef<HTMLDivElement>(null);

  const aboutFeedRef = useRef<HTMLDivElement>(null);

  // アニメーション進行度の定数をメモ化
  const ANIMATION_CONSTANTS = useMemo(
    () =>
      ({
        // Main content animation
        MAIN_TEXT1_START: 0.38,
        MAIN_TEXT1_END: 0.42,
        ABOUT1_SHOW_START: 0.39,
        ABOUT1_SHOW_END: 0.43,
        ABOUT2_SHOW_START: 0.4,
        ABOUT2_SHOW_END: 0.44,
        MAIN_TEXT2_START: 0.55,
        MAIN_TEXT2_END: 0.59,
        MAIN_TEXT3_START: 0.72,
        MAIN_TEXT3_END: 0.76,

        // About feed animation
        ABOUT_OPACITY_START: 0.88,
        ABOUT_OPACITY_END: 0.936,
        SCENE_PROGRESS_START: 0.93,
        SCENE_PROGRESS_END: 0.98,
      } as const),
    []
  );

  useGSAP(() => {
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
      !aboutFeedRef.current
    ) {
      return;
    }

    // タイトルアニメーションの初期化
    initializeTitleAnimation();

    ScrollTrigger.create({
      trigger: aboutRef.current,
      start: "top bottom",
      end: "bottom top",
      fastScrollEnd: true,
      preventOverlaps: true,
      onUpdate: ({ progress }) => {
        setAboutProgress(progress);

        // プログレスバー更新
        updateProgressBar(progress);

        // タイトルアニメーション更新
        updateTitleAnimation(progress);

        // about本編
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
        const mainText2Progress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.MAIN_TEXT2_START,
          ANIMATION_CONSTANTS.MAIN_TEXT2_END
        );
        const mainText3Progress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.MAIN_TEXT3_START,
          ANIMATION_CONSTANTS.MAIN_TEXT3_END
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

        gsap.set(mainText2Ref.current, {
          "--progress": mainText2Progress,
        });
        gsap.set(about1FeedRef.current, {
          "--progress": mainText2Progress,
        });
        gsap.set(about3Ref.current, {
          "--progress": mainText2Progress,
        });

        gsap.set(mainText3Ref.current, {
          "--progress": mainText3Progress,
        });
        gsap.set(about2FeedRef.current, {
          "--progress": mainText3Progress,
        });
        gsap.set(about4Ref.current, {
          "--progress": mainText3Progress,
        });

        // about feed
        const aboutOpacityProgress = calculateAnimationProgress(
          progress,
          ANIMATION_CONSTANTS.ABOUT_OPACITY_START,
          ANIMATION_CONSTANTS.ABOUT_OPACITY_END
        );
        gsap.set(aboutFeedRef.current, {
          scale: 1 + aboutOpacityProgress,
          opacity: 1 - aboutOpacityProgress,
        });

        // sceneProgress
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

    return () => {
      cleanup();
    };
  }, []);

  return (
    <section ref={aboutRef} aria-labelledby="about-title" className="relative">
      <div
        id="about"
        ref={aboutHgroupRef}
        className="h-[500vh] relative contain-paint mask-feed-to-right"
      >
        <div className="sticky wrapper top-0 h-screen grid justify-center content-center py-8">
          <hgroup className="relative">
            <h2
              ref={aboutSubTitleRef}
              className="absolute top-full right-0 font-bold text-4xl flex items-center gap-2"
              id="about-title"
            >
              <span className="inline-block w-8 h-1 bg-foreground"></span>
              私について
            </h2>
            <div
              role="text"
              ref={aboutTitleRef}
              className="font-serif text-8xl-en tracking-tight px-3 flex flex-col"
            >
              <span>Get to know</span>
              <span>
                <span className="italic text-accent">About</span> me
              </span>
            </div>
          </hgroup>
          <p role="text" ref={aboutTextRef} className="mt-8">
            フロントエンドエンジニアの福沢コウです。
            <br />
            インタラクティブな技術を活用し、
            <br />
            「見やすく・使いやすく・体験の良いWebサイト」
            <br />
            の制作を心がけています。
          </p>
        </div>
      </div>

      <section className="h-[1000vh] relative contain-paint">
        <div
          ref={aboutFeedRef}
          className="sticky top-0 h-screen wrapper grid-wrapper"
        >
          {/* about 本文 */}
          <div className="col-span-5 col-start-1 row-span-full content-center space-y-8 mt-[16px]">
            <p ref={mainText1Ref} className="mask-left-to-right">
              <span className="font-bold text-accent text-4xl">
                私のキャリアは最悪でした。
              </span>
              中退後の不安定な時期を経てリゾートホテルで住み込みで働いていた頃、「このままではいけない」という強い思いから、2023年、偶然手にしたWebデザインの本をきっかけに独学を始めました。当初はパソコン初心者でHTMLの基礎からの学習でしたが、自分を信じて学習を続け、数カ月後に就職。Web更新の業務に携わりながら、awwwardsやFWAに掲載される海外のWebサイトに憧れ、「将来的にはこうした体験を届けたい」という強烈なモチベーションを得ました。
            </p>
            <p ref={mainText2Ref} className="mask-left-to-right">
              しかし、数ヶ月で業務に慣れるとより挑戦的な環境を求めるようになり、会社の方針や技術スタックに将来性を見出せず退職。2025年2月からは専念して独学に取り組み、セマンティックマークアップを研究していた会社時代とは一転、GSAPやThree.js、WebGLなどのインタラクティブな表現技術を中心にスキルを磨いています。勉強することは尽きず、学びの過程そのものが楽しみです。
            </p>
            <p ref={mainText3Ref} className="mask-left-to-right">
              AIは既存の情報収集・分析には強みがありますが、高度なコード生成はまだ難しいと感じています。だからこそ、自らその水準に到達し、創造的で価値あるWeb体験を提供できるエンジニアを目指しています。このポートフォリオは、その歩みの一端です。
            </p>
          </div>
          {/* about1 */}
          <div
            ref={about1FeedRef}
            className="col-span-4 -col-end-2 row-span-4 row-start-4 mask-feed-to-right"
          >
            <div ref={about1ShowRef} className="mask-left-to-right">
              <h3 className="mb-2 text-2xl font-bold">強み</h3>
              <p>
                Web制作会社でSEO最適化やパフォーマンス改善、WordPressサイトの高速化を実現。
                <br />
                制作部署ではないながらハングリーに仕事をもらい、デザイナーと連携してLPを多数コーディング。
                <br />
                常に最適な実装を意識し、レスポンシブデザインやアクセシビリティ、クロスブラウザ対応を実践。
              </p>
            </div>
          </div>
          {/* about2 */}
          <div
            ref={about2FeedRef}
            className="col-span-5 -col-end-1 row-span-4 row-start-8 mask-feed-to-right"
          >
            <div ref={about2ShowRef} className="mask-left-to-right text-right">
              <h3 className="mb-2 text-2xl font-bold">技術スタック</h3>
              <ul className="text-base-en">
                <li>HTML, CSS, JavaScript, TypeScript, React, Next.js</li>
                <li>Three.js, WebGL, GSAP</li>
                <li>Node.js, Express, PHP</li>
                <li>Figma, Photoshop, Illustrator</li>
                <li>Git, Prisma, microCMS, Firebase, Supabase</li>
              </ul>
            </div>
          </div>
          {/* about3 */}
          <div
            ref={about3Ref}
            className="col-span-5 -col-end-1 row-span-4 row-start-4 mask-left-to-right"
          >
            <h3 className="mb-2 text-2xl font-bold text-right">目標・予定</h3>
            <ul className="text-right">
              <li>大手アワードサイトでの受賞・掲載</li>
              <li>WebAssembly,RUST習得</li>
              <li>WebWorker、WebGPUなど、次世代Web技術の習得</li>
              <li>PWA、ServiceWorker、オフライン対応技術の実装</li>
              <li>より高度なGLSLやTSLの習得</li>
            </ul>
          </div>
          {/* about4 */}
          <div
            ref={about4Ref}
            className="col-span-5 -col-end-1 row-span-4 row-start-8 mask-left-to-right"
          >
            <h3 className="mb-2 text-2xl font-bold">夢</h3>
            <ul>
              <li>情報系の大学に所属し学ぶ</li>
              <li>web制作の知識を深める</li>
              <li>オープンソースコミュニティへの貢献</li>
              <li>フロントエンド技術の最前線で活躍</li>
              <li>田舎の大きな一軒家で暮らす</li>
              <li>ペットを飼う</li>
            </ul>
          </div>
        </div>
      </section>
    </section>
  );
}

export default memo(About);
