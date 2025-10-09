import { RefObject } from "react";

type DemosHeaderProps = {
  hgroupRef: RefObject<HTMLDivElement | null>;
  subTitleRef: RefObject<HTMLParagraphElement | null>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  titleTextRef: RefObject<HTMLParagraphElement | null>;
};

/**
 * Demosセクションのヘッダー（タイトル）コンポーネント
 */
export function DemosHeader({
  hgroupRef,
  subTitleRef,
  titleRef,
  titleTextRef,
}: DemosHeaderProps) {
  return (
    <header
      id="demos"
      ref={hgroupRef}
      className="md:h-[500vh] relative contain-paint mask-left-to-right"
    >
      <div className="md:sticky wrapper top-0 md:h-screen grid justify-center content-center pt-120 pb-60 md:py-8">
        <hgroup className="relative flex flex-col-reverse gap-8 md:gap-0 md:block">
          <h2
            ref={subTitleRef}
            className="absolute bottom-full top-0 right-0 font-bold text-2xl md:text-4xl flex items-center gap-2"
            id="demos-title"
          >
            <span className="inline-block w-8 h-1 md:h-[2px] bg-foreground"></span>
            制作デモ
          </h2>
          <div
            role="text"
            ref={titleRef}
            className="font-serif text-8xl-en tracking-tight flex flex-col"
          >
            <span>
              Several <span className="italic text-accent">Demos</span>
            </span>
            <span>as exercises</span>
          </div>
        </hgroup>
        <p
          role="text"
          ref={titleTextRef}
          className="mt-24 md:mt-8 text-sub md:text-foreground use-wbr"
        >
          練習の一環として制作したデモサイトを
          <wbr />
          いくつかご紹介します。
          <br />
          実際に目にしたデザインやYouTube動画を参考に、
          <wbr />
          短時間で再現したものです。
          <br />
          本番環境レベルには至っていないため、
          <wbr />
          抜粋して一部のみ掲載しています。
        </p>
      </div>
    </header>
  );
}
