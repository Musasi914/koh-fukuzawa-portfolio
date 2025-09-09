"use client";

import { useStore } from "@/store/store";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";
gsap.registerPlugin(ScrollTrigger, SplitText);

type AboutProps = {
  sceneNumber: number;
};

export default function About({ sceneNumber }: AboutProps) {
  // base
  const aboutRef = useRef<HTMLDivElement>(null!);
  const temp = useRef(0);
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const setAboutProgress = useStore((state) => state.setAboutProgress);

  // animation title
  const aboutTitleRef = useRef<HTMLHeadingElement>(null!);
  const aboutTextRef = useRef<HTMLParagraphElement>(null!);
  const aboutHgroupRef = useRef<HTMLDivElement>(null!);

  // animation about
  const about1ShowRef = useRef<HTMLDivElement>(null!);
  const about1FeedRef = useRef<HTMLDivElement>(null!);
  const about2ShowRef = useRef<HTMLDivElement>(null!);
  const about2FeedRef = useRef<HTMLDivElement>(null!);
  const about3Ref = useRef<HTMLDivElement>(null!);
  const about4Ref = useRef<HTMLDivElement>(null!);

  useGSAP(() => {
    // title
    const title = SplitText.create(aboutTitleRef.current, {
      type: "chars",
    });
    const titleText = SplitText.create(aboutTextRef.current, {
      type: "lines",
      mask: "lines",
    });

    gsap.set(title.chars, {
      yPercent: 100,
      skewX: -25,
      transformOrigin: "left bottom",
      opacity: 0,
    });
    gsap.set(titleText.lines, {
      opacity: 0,
      yPercent: 100,
    });

    ScrollTrigger.create({
      trigger: aboutRef.current,
      start: "top bottom",
      end: "bottom top",
      fastScrollEnd: true,
      preventOverlaps: true,
      onUpdate: ({ progress }) => {
        setAboutProgress(progress);

        // title
        for (const [index, char] of title.chars.entries()) {
          const titleProgress = calculateAnimationProgress(
            progress,
            0.1 + index * 0.004,
            0.15 + index * 0.004
          );
          gsap.set(char, {
            yPercent: (1 - titleProgress) * 100,
            skewX: (1 - titleProgress) * -25,
            opacity: titleProgress,
          });
        }
        // titleText
        const titleTextProgress = calculateAnimationProgress(
          progress,
          0.13,
          0.16
        );
        gsap.set(titleText.lines, {
          opacity: titleTextProgress,
          yPercent: (1 - titleTextProgress) * 100,
          duration: 0.1,
        });
        // about- titleのopacity
        const aboutHgroupProgress = calculateAnimationProgress(
          progress,
          0.28,
          0.33
        );
        gsap.set(aboutHgroupRef.current, {
          opacity: 1 - aboutHgroupProgress,
        });

        // about
        const aboutStartProgress = calculateAnimationProgress(
          progress,
          0.46,
          0.51
        );
        gsap.set(about1ShowRef.current, {
          "--progress": aboutStartProgress,
        });
        gsap.set(about2ShowRef.current, {
          "--progress": aboutStartProgress,
        });

        // about3-show
        const about3StartProgress = calculateAnimationProgress(
          progress,
          0.62,
          0.67
        );
        gsap.set(about1FeedRef.current, {
          "--progress": about3StartProgress,
        });
        gsap.set(about3Ref.current, {
          "--progress": about3StartProgress,
        });

        // about4-show
        const about4StartProgress = calculateAnimationProgress(
          progress,
          0.75,
          0.8
        );
        gsap.set(about2FeedRef.current, {
          "--progress": about4StartProgress,
        });
        gsap.set(about4Ref.current, {
          "--progress": about4StartProgress,
        });

        // about opoacity
        const aboutOpacityProgress = calculateAnimationProgress(
          progress,
          0.87,
          0.92
        );
        gsap.set(aboutRef.current, {
          opacity: 1 - aboutOpacityProgress,
        });

        // sceneProgress
        const aboutProgress = calculateAnimationProgress(progress, 0.93, 0.98);
        if (aboutProgress !== temp.current) {
          setSceneProgress(aboutProgress + sceneNumber);
        }
        temp.current = aboutProgress;
      },
    });
  }, []);

  return (
    <section ref={aboutRef} aria-labelledby="about-title" className="relative">
      <div ref={aboutHgroupRef} className="h-[400vh] contain-paint">
        <div className="sticky wrapper top-0 h-screen grid justify-center content-center">
          <h2
            ref={aboutTitleRef}
            id="about-title"
            className="font-serif text-8xl-en italic mb-4 pl-2 overflow-y-clip"
          >
            About Me
          </h2>
          <p ref={aboutTextRef}>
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

      <section className="h-[700vh] relative contain-paint">
        <div className="sticky top-0 h-screen wrapper grid-wrapper">
          <div
            ref={about1FeedRef}
            className="col-span-4 col-start-2 row-span-full row-start-6 mask-feed-to-right"
          >
            <div ref={about1ShowRef} className="mask-left-to-right">
              <h3 className="mb-4 italic text-4xl-en font-serif">
                - Technology
              </h3>
              <ul>
                <li>HTML, CSS, JavaScript, TypeScript, React, Next.js</li>
                <li>Three.js, WebGL, GSAP</li>
                <li>Node.js, Express, PHP</li>
                <li>Figma, Photoshop, Illustrator</li>
                <li>Git, Prisma, microCMS, Firebase, Supabase</li>
              </ul>
            </div>
          </div>
          <div
            ref={about2FeedRef}
            className="col-span-4 col-start-8 row-span-full row-start-6 mask-feed-to-right"
          >
            <div ref={about2ShowRef} className="mask-left-to-right">
              <h3 className="mb-4 italic text-4xl-en font-serif">- Strength</h3>
              <p>
                Web制作会社で1年間従事。
                <br />
                SEO最適化やパフォーマンス改善、WordPressサイトの高速化を実現。
                <br />
                制作部署ではないながら、ハングリーに仕事をもらい、
                <br />
                数々のLPをデザイナーと連携しつつコーディング。
                <br />
                常に最適な実装を考え仕事をしています。
                <br />
                レスポンシブデザイン、アクセシビリティ対応、
                <br />
                クロスブラウザ対応の実装経験豊富。
                <br />
                ユーザビリティを重視した開発を心がけています。
              </p>
            </div>
          </div>
          <div
            ref={about3Ref}
            className="col-span-4 col-start-2 row-span-full row-start-6 mask-left-to-right"
          >
            <h3 className="mb-4 italic text-4xl-en font-serif">- Goal</h3>
            <ul className="list-disc pl-4">
              <li>
                アワードサイト（Awwwards, FWA, CSS Design Awards）での受賞
              </li>
              <li>フロントエンド技術の最前線で活躍</li>
              <li>
                3D表現やインタラクティブ技術を活用した、新しいWeb体験の創造
              </li>
              <li>オープンソースコミュニティへの貢献</li>
              <li>後進のエンジニアの育成や、技術的な知見の共有</li>
              <li>より高度なGLSLの習得</li>
              <li>
                WebAssemblyを利用しネイティブレベルのパフォーマンス実現技術の習得
              </li>
              <li>
                PWA（Progressive Web
                App）、ServiceWorker、オフライン対応技術の実装
              </li>
              <li>WebWorker、WebGPUなど、次世代Web技術の習得</li>
            </ul>
          </div>
          <div
            ref={about4Ref}
            className="col-span-4 col-start-8 row-span-full row-start-6 mask-left-to-right"
          >
            <h3 className="mb-4 italic text-4xl-en font-serif">- Dream</h3>
            <ul className="list-disc pl-4">
              <li>通信でも良いので情報系の大学に所属し学ぶ</li>
              <li>webやソフトウェアの知識を深める</li>
              <li>田舎の大きな一軒家で暮らす</li>
              <li>猫か犬を飼う</li>
            </ul>
          </div>
        </div>
      </section>
    </section>
  );
}
