import { RefObject } from "react";

type AboutHeaderProps = {
  aboutHgroupRef: RefObject<HTMLDivElement | null>;
  aboutSubTitleRef: RefObject<HTMLParagraphElement | null>;
  aboutTitleRef: RefObject<HTMLHeadingElement | null>;
  aboutTextRef: RefObject<HTMLParagraphElement | null>;
};

/**
 * Aboutセクションのヘッダー部分
 * タイトル、サブタイトル、説明文を表示
 */
export function AboutHeader({
  aboutHgroupRef,
  aboutSubTitleRef,
  aboutTitleRef,
  aboutTextRef,
}: AboutHeaderProps) {
  return (
    <header
      id="about"
      ref={aboutHgroupRef}
      className="md:h-[500vh] relative contain-paint mask-feed-to-right"
    >
      <div className="md:sticky wrapper top-0 md:h-screen grid pt-120 pb-40 md:py-8 bg-background md:bg-transparent">
        <hgroup className="relative flex flex-col-reverse items-center md:items-start gap-4 text-center md:text-left">
          <h2
            ref={aboutSubTitleRef}
            className="font-bold text-2xl md:text-4xl"
            id="about-title"
          >
            私について
          </h2>
          <div
            role="text"
            ref={aboutTitleRef}
            className="text-8xl-en tracking-tight flex flex-col"
          >
            <span className="font-bold">The Story</span>
            <span className="font-serif font-normal">of mine</span>
          </div>
        </hgroup>
        <p
          role="text"
          ref={aboutTextRef}
          className="mt-24 md:mt-12 text-sub md:text-foreground md:w-1/3 use-wbr text-center md:text-left"
        >
          フロントエンドエンジニア /<wbr className="md:hidden" /> フリーランスの
          <wbr className="hidden md:inline" />
          福沢コウです。
          <br />
          モダン技術とアクセシビリティや
          <wbr />
          パフォーマンスの知識を活用し、
          <wbr />
          「見やすく・使いやすく・体験の良いWebサイト」の
          <wbr />
          制作を心がけています。
        </p>
      </div>
    </header>
  );
}
