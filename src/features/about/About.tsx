"use client";

import { useStore } from "@/store/store";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

type AboutProps = {
  sceneNumber: number;
};

export default function About({ sceneNumber }: AboutProps) {
  const aboutRef = useRef<HTMLDivElement>(null!);
  const temp = useRef(0);
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const setAboutProgress = useStore((state) => state.setAboutProgress);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: aboutRef.current,
      start: "top bottom",
      end: "bottom bottom",
      fastScrollEnd: true,
      preventOverlaps: true,
      onUpdate: (self) => {
        setAboutProgress(self.progress);

        const aboutProgress = gsap.utils.clamp(
          0,
          1,
          gsap.utils.mapRange(0.95, 1, 0, 1, self.progress)
        );
        if (aboutProgress !== temp.current) {
          setSceneProgress(aboutProgress + sceneNumber);
        }
        temp.current = aboutProgress;
      },
    });
  }, []);

  return (
    <section ref={aboutRef} aria-labelledby="about-title">
      <div className="h-[300vh] relative contain-paint">
        <div className="sticky wrapper top-0 h-screen">
          <h2 id="about-title" className="font-serif text-8xl-en italic">
            About Me
          </h2>
          <p>
            フロントエンドエンジニアの福沢コウです。
            <br />
            インタラクティブな技術を活用し、「見やすく・使いやすく・体験の良いWebサイト」の制作を心がけています。
          </p>
        </div>
      </div>

      <section className="h-[200vh] relative contain-paint">
        <div className="sticky top-0 h-screen">
          <h3 className="text-4xl font-serif">技術スタック</h3>
          <p className="">
            フロントエンド: HTML, CSS, JavaScript, TypeScript, React, Next.js
            <br />
            3D・アニメーション: Three.js, WebGL, GSAP
            <br />
            バックエンド: Node.js, Express, PHP
            <br />
            デザインツール: Figma, Photoshop, Illustrator
            <br />
            その他: Git, Prisma, microCMS, Firebase, Supabase
          </p>
        </div>
      </section>

      <section className="h-[200vh] relative contain-paint">
        <div className="sticky top-0 h-screen">
          <h3 className="text-4xl font-serif">強み・経験</h3>
          <p>
            Web制作会社で1年間従事。
            <br />
            SEO最適化やパフォーマンス改善、WordPressサイトの高速化を実現。
            <br />
            制作部署ではないながら、ハングリーに仕事をもらい、数々のLPをデザイナーと連携しつつコーディング。
            <br />
            常に最適な実装を考え仕事をしています。
            <br />
            レスポンシブデザイン、アクセシビリティ対応、クロスブラウザ対応の実装経験豊富。
            <br />
            ユーザビリティを重視した開発を心がけています。
          </p>
        </div>
      </section>

      <section className="h-[200vh] relative contain-paint">
        <div className="sticky top-0 h-screen">
          <h3 className="text-4xl font-serif">学習・研究</h3>
          <p>
            最新のWeb技術トレンドを常にキャッチアップし、実践的なスキルを習得。
            <br />
            WebGL、Three.js、GLSLシェーダーなど、3D表現技術の研究と実装。
            <br />
            パフォーマンス最適化、Core Web Vitals、Lighthouseスコア改善の研究。
            <br />
            アクセシビリティ、SEOなど、Webサイトの品質向上に関する学習。
          </p>
        </div>
      </section>

      <section className="h-[200vh] relative contain-paint">
        <div className="sticky top-0 h-screen">
          <h3 className="text-4xl font-serif">目標・ビジョン</h3>
          <ul>
            <li>アワードサイト（Awwwards, FWA, CSS Design Awards）での受賞</li>
            <li>技術の習得と創造性の追求</li>
            <li>フロントエンド技術の最前線で活躍</li>
            <li>3D表現やインタラクティブ技術を活用した、新しいWeb体験の創造</li>
            <li>オープンソースコミュニティへの貢献</li>
            <li>後進のエンジニアの育成や、技術的な知見の共有</li>
          </ul>
        </div>
      </section>

      <section className="h-[200vh] relative contain-paint">
        <div className="sticky top-0 h-screen">
          <h3 className="text-4xl font-serif">今後の学習計画</h3>
          <p>
            高度なGLSLの習得。
            <br />
            WebAssemblyを利用しネイティブレベルのパフォーマンス実現技術の研究。
            <br />
            PWA（Progressive Web
            App）、ServiceWorker、オフライン対応技術の実装。
            <br />
            WebWorker、WebGPUなど、次世代Web技術の習得。
            <br />
            機械学習・AI技術をWebアプリケーションに統合する技術の研究。
          </p>
        </div>
      </section>
    </section>
  );
}
