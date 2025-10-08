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
      <div className="md:sticky wrapper top-0 md:h-screen grid content-center justify-items-end justify-center pt-120 pb-60 md:py-8">
        <hgroup className="relative flex flex-col-reverse items-center md:items-start gap-8 md:gap-4">
          <h2
            ref={subTitleRef}
            className="md:absolute -bottom-4 md:translate-y-full font-bold text-2xl md:text-4xl"
            id="demos-title"
          >
            制作デモ
          </h2>
          <div
            role="text"
            ref={titleRef}
            className="text-8xl-en tracking-tight flex flex-col text-center md:text-left"
          >
            <span className="font-serif font-normal flex md:block gap-4">
              Several <span className="font-sans font-bold">Demos</span>
            </span>
            <span className="font-serif font-normal italic hidden md:inline">
              as Exercises
            </span>
          </div>
        </hgroup>
        <p
          role="text"
          ref={titleTextRef}
          className="mt-24 md:mt-12 text-sub md:text-foreground use-wbr text-center md:text-left"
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
