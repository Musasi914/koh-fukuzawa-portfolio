import { RefObject } from "react";

type Hero1SectionProps = {
  hero1Ref: RefObject<HTMLDivElement | null>;
  hero1TitleRef: RefObject<HTMLHeadingElement | null>;
  hero1SubTitleRef: RefObject<HTMLParagraphElement | null>;
  hero1TextRef: RefObject<HTMLParagraphElement | null>;
};

/**
 * Hero1セクション（制作哲学）
 * タイトル、サブタイトル、本文テキストを表示
 */
export function Hero1Section({
  hero1Ref,
  hero1TitleRef,
  hero1SubTitleRef,
  hero1TextRef,
}: Hero1SectionProps) {
  return (
    <header
      ref={hero1Ref}
      className="md:h-[600vh] relative mask-feed-to-right contain-paint bg-background md:bg-transparent"
    >
      <div className="md:sticky top-0 md:h-screen wrapper grid content-center pt-60 pb-80 md:py-8">
        <hgroup className="relative flex flex-col-reverse gap-4 items-center md:items-start text-center md:text-left">
          <h2
            ref={hero1SubTitleRef}
            className="font-bold text-2xl md:text-4xl w-fit"
            id="hero-title"
          >
            制作哲学
          </h2>
          <div
            role="text"
            ref={hero1TitleRef}
            className="font-serif text-8xl-en flex flex-col"
          >
            <span className="font-normal">Behind My</span>
            <span className="font-sans font-bold tracking-tight">
              Creations
            </span>
          </div>
        </hgroup>
        <p
          role="text"
          ref={hero1TextRef}
          className="text-sub md:text-foreground mt-12 md:w-1/3 use-wbr text-center md:text-left"
        >
          AI時代の今こそ、創造性・表現力・ユーザー体験へのこだわりが
          <wbr />
          一層重要になる。
          <br />
          その軸をぶらさずに、技術を深く探求し、自分にしか生み出せない価値を
          <wbr />
          形にしていきます。
        </p>
      </div>
    </header>
  );
}
