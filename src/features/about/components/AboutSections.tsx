import { RefObject } from "react";

type AboutSectionsProps = {
  about1ShowRef: RefObject<HTMLDivElement | null>;
  about1FeedRef: RefObject<HTMLDivElement | null>;
  about2ShowRef: RefObject<HTMLDivElement | null>;
  about2FeedRef: RefObject<HTMLDivElement | null>;
  about3Ref: RefObject<HTMLDivElement | null>;
  about4Ref: RefObject<HTMLDivElement | null>;
};

/**
 * Aboutセクションのサブセクション
 * 強み、技術スタック、目標・予定、夢の4つのセクション
 */
export function AboutSections({
  about1ShowRef,
  about1FeedRef,
  about2ShowRef,
  about2FeedRef,
  about3Ref,
  about4Ref,
}: AboutSectionsProps) {
  return (
    <>
      {/* 強み */}
      <div
        ref={about1FeedRef}
        className="sp-wrapper col-span-5 -col-end-1 row-span-5 row-start-4 mask-feed-to-right"
      >
        <div ref={about1ShowRef} className="mask-left-to-right">
          <h3 className="relative text-2xl font-bold text-center md:text-left">
            <span className="relative z-10 bg-background md:bg-transparent">
              強み
            </span>
            <span className="bg-accent w-full h-1 absolute top-1/2 left-0 -translate-y-1/2 md:hidden"></span>
          </h3>
          <p className="mt-12 md:mt-4 text-sub md:text-foreground flex flex-col gap-8 md:gap-0">
            <span>
              Web制作会社でSEO最適化やパフォーマンス改善、WordPressサイトの高速化を
              <span className="inline-block">実現。</span>
            </span>
            <span>
              制作部署ではないながらハングリーに仕事をもらい、デザイナーと連携してLPを多数
              <span className="inline-block">コーディング。</span>
            </span>
            <span>
              常に最適な実装を意識し、レスポンシブデザインやアクセシビリティ、クロスブラウザ対応を
              <span className="inline-block">実践。</span>
            </span>
          </p>
        </div>
      </div>

      {/* 技術スタック */}
      <div
        ref={about2FeedRef}
        className="sp-wrapper col-span-5 -col-end-1 row-span-4 row-start-8 mask-feed-to-right"
      >
        <div ref={about2ShowRef} className="mask-left-to-right md:text-right">
          <h3 className="relative text-2xl font-bold text-center md:text-right">
            <span className="relative z-10 bg-background md:bg-transparent">
              技術スタック
            </span>
            <span className="bg-accent w-full h-1 absolute top-1/2 left-0 -translate-y-1/2 md:hidden"></span>
          </h3>
          <ul className="mt-12 md:mt-4 text-base-en text-sub md:text-foreground">
            <li>HTML, CSS, JavaScript, TypeScript, React, Next.js</li>
            <li>Three.js, WebGL, GSAP</li>
            <li>Node.js, Express, PHP</li>
            <li>Figma, Photoshop, Illustrator</li>
            <li>Git, Prisma, microCMS, Firebase, Supabase</li>
          </ul>
        </div>
      </div>

      {/* 目標・予定 */}
      <div
        ref={about3Ref}
        className="sp-wrapper col-span-5 -col-end-1 row-span-5 row-start-4 mask-left-to-right"
      >
        <h3 className="relative text-2xl font-bold text-center md:text-right">
          <span className="relative z-10 bg-background md:bg-transparent">
            目標・予定
          </span>
          <span className="bg-accent w-full h-1 absolute top-1/2 left-0 -translate-y-1/2 md:hidden"></span>
        </h3>
        <ul className="mt-12 md:mt-4 md:text-right text-sub md:text-foreground list-disc list-inside md:list-none -indent-14 pl-14 md:indent-0 md:pl-0">
          <li>大手アワードサイトでの受賞・掲載</li>
          <li>WebAssembly,RUST習得</li>
          <li>WebWorker、WebGPUなど、次世代Web技術の習得</li>
          <li>PWA、ServiceWorker、オフライン対応技術の実装</li>
          <li>より高度なGLSLやTSLの習得</li>
        </ul>
      </div>

      {/* 夢 */}
      <div
        ref={about4Ref}
        className="sp-wrapper col-span-5 -col-end-1 row-span-4 row-start-8 mask-left-to-right"
      >
        <h3 className="relative text-2xl font-bold text-center md:text-left">
          <span className="relative z-10 bg-background md:bg-transparent">
            夢
          </span>
          <span className="bg-accent w-full h-1 absolute top-1/2 left-0 -translate-y-1/2 md:hidden"></span>
        </h3>
        <ul className="mt-12 md:mt-4 text-sub md:text-foreground list-disc list-inside md:list-none -indent-14 pl-14 md:indent-0 md:pl-0">
          <li>情報系の大学に所属し学ぶ</li>
          <li>web制作の知識を深める</li>
          <li>オープンソースコミュニティへの貢献</li>
          <li>フロントエンド技術の最前線で活躍</li>
          <li>田舎の大きな一軒家で暮らす</li>
          <li>ペットを飼う</li>
        </ul>
      </div>
    </>
  );
}
