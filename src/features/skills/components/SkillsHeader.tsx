import { RefObject } from "react";

type SkillsHeaderProps = {
  hgroupRef: RefObject<HTMLDivElement | null>;
  skillsSubTitleRef: RefObject<HTMLParagraphElement | null>;
  skillsTitleRef: RefObject<HTMLHeadingElement | null>;
  titleTextRef: RefObject<HTMLParagraphElement | null>;
};

/**
 * Skillsセクションのヘッダー（タイトル）コンポーネント
 */
export function SkillsHeader({
  hgroupRef,
  skillsSubTitleRef,
  skillsTitleRef,
  titleTextRef,
}: SkillsHeaderProps) {
  return (
    <header
      id="skills"
      ref={hgroupRef}
      className="md:h-[500vh] grid md:block items-center relative mt:contain-paint mask-feed-to-right bg-background md:bg-transparent pt-120 pb-40 md:p-0"
    >
      <div className="relative md:sticky top-0 md:h-screen wrapper grid py-8">
        <hgroup className="relative flex flex-col-reverse items-center md:items-start gap-8 md:gap-4 text-shadow-sm">
          <h2
            ref={skillsSubTitleRef}
            className="font-bold text-2xl md:text-4xl"
            id="skills-title"
          >
            スキル等紹介
          </h2>
          <div
            role="text"
            ref={skillsTitleRef}
            className="text-8xl-en flex flex-col tracking-tight text-center md:text-left"
          >
            <span className="font-serif font-normal">Showcasing</span>
            <span className="font-bold mt-2">Skills</span>
            <span className="font-serif italic font-normal hidden md:inline">
              in Models
            </span>
          </div>
        </hgroup>
        <p
          role="text"
          ref={titleTextRef}
          className="col-span-full mt-24 md:mt-12 text-sub md:text-foreground md:w-1/3 use-wbr text-center md:text-left"
        >
          勉強や趣味について紹介します。
          <br />
          モデルやパーティクルの動きなど、
          <wbr />
          表現の一端を楽しんでいただければ幸いです。
        </p>
      </div>
    </header>
  );
}
