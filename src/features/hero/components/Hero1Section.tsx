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
      <div className="md:sticky top-0 md:h-screen wrapper grid content-center pt-60 pb-80 md:py-8 justify-center">
        <hgroup className="relative">
          <h2
            ref={hero1SubTitleRef}
            className="absolute bottom-2 right-2 font-bold text-2xl md:text-4xl flex items-center gap-2"
            id="hero-title"
          >
            <span className="inline-block w-8 h-1 md:h-[2px] bg-foreground"></span>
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
            <span className="md:ml-12">of mine</span>
          </div>
        </hgroup>
        <p
          role="text"
          ref={hero1TextRef}
          className="col-span-full mt-24 md:mt-8 md:ml-2 text-sub md:text-foreground"
        >
          AI時代に突入し、「エンジニア不要論」が話題になることも少なくありません。
          <br />
          しかし私はそのような風潮に流されず、自分にしか生み出せない価値が出せるまで勉強を続けたいと思っています。
          <br />
          効率や自動化が進む時代だからこそ、創造性・表現力・ユーザー体験へのこだわりが一層重要になる。
          <br />
          その軸をぶらさずに、技術を深く探求し、成果物に反映させていきます。
        </p>
      </div>
    </header>
  );
}
