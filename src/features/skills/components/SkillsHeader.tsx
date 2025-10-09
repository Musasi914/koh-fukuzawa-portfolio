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
      <div className="relative md:sticky top-0 md:h-screen wrapper grid content-center py-8 justify-center">
        <hgroup className="relative flex flex-col-reverse gap-8 md:block text-shadow-sm">
          <h2
            ref={skillsSubTitleRef}
            className="absolute bottom-[min(35%,10rem)] right-0 font-bold text-2xl md:text-4xl flex items-center gap-4"
            id="skills-title"
          >
            <span className="inline-block w-8 h-1 md:h-[2px] bg-foreground"></span>
            スキル等紹介
          </h2>
          <div
            role="text"
            ref={skillsTitleRef}
            className="font-serif text-8xl-en tracking-tight flex flex-col"
          >
            <span>Introduce</span>
            <span>
              <span className="italic text-accent">Skills</span>
              <span className="relative top-3">&#43;</span>&alpha;
            </span>
            <span>through model</span>
          </div>
        </hgroup>
        <p
          role="text"
          ref={titleTextRef}
          className="col-span-full mt-24 md:mt-8 text-sub md:text-foreground use-wbr"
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
