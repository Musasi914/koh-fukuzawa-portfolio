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
      <div className="md:sticky wrapper top-0 md:h-screen grid justify-center content-center pt-120 pb-40 md:py-8 bg-background md:bg-transparent">
        <hgroup className="relative flex flex-col-reverse md:block">
          <h2
            ref={aboutSubTitleRef}
            className="absolute md:top-full right-0 font-bold text-2xl md:text-4xl flex items-center gap-2"
            id="about-title"
          >
            <span className="inline-block w-8 h-1 md:h-[2px] bg-foreground"></span>
            私について
          </h2>
          <div
            role="text"
            ref={aboutTitleRef}
            className="font-serif text-8xl-en tracking-tight px-3 flex flex-col"
          >
            <span>Get to know</span>
            <span className="md:ml-12">
              <span className="italic text-accent">About</span> me
            </span>
          </div>
        </hgroup>
        <p
          role="text"
          ref={aboutTextRef}
          className="mt-24 md:mt-8 md:ml-4 text-sub md:text-foreground use-wbr"
        >
          フロントエンドエンジニアの福沢コウです。
          <br />
          モダン技術とアクセシビリティやパフォーマンスの知識を活用し、
          <br className="hidden md:block" />
          「見やすく・使いやすく・体験の良いWebサイト」
          <wbr />
          の制作を心がけています。
        </p>
      </div>
    </header>
  );
}
