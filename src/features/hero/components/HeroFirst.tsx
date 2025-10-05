import { createRefCallback } from "@/utils/mapRefs";
import { RefObject } from "react";

type HeroFirstProps = {
  heroTitleWrapperRef: RefObject<HTMLDivElement | null>;
  heroTitleRef: RefObject<HTMLHeadingElement | null>;
  heroTextRef: RefObject<HTMLDivElement | null>;
  pageLoadingAnimationRefs: RefObject<Map<number, HTMLSpanElement> | null>;
};

/**
 * ヒーローセクションの最初の部分（Welcome to my PORTFOLIO）
 * ローディング完了後に表示され、スクロールでアニメーション
 */
export function HeroFirst({
  heroTitleWrapperRef,
  heroTitleRef,
  heroTextRef,
  pageLoadingAnimationRefs,
}: HeroFirstProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="md:h-[200vh] relative contain-paint"
    >
      <div className="md:sticky wrapper grid items-center justify-center grid-wrapper top-0 h-screen">
        <h1 className="sr-only" id="page-title">
          福沢コウのポートフォリオサイト
        </h1>
        {/* hero-title */}
        <p
          ref={heroTitleWrapperRef}
          className="relative col-span-full row-start-3 md:row-start-4 md:row-span-4 grid items-center justify-center"
        >
          <span
            ref={createRefCallback(pageLoadingAnimationRefs, 0)}
            className="block font-serif text-base-en md:text-4xl-en leading-none text-center"
          >
            Welcome to my
          </span>
          <span
            ref={heroTitleRef}
            role="text"
            className="flex items-end font-serif italic text-[16.3vw] leading-none text-center font-bold text-accent [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]"
          >
            PORTFOLIO
          </span>
          <span
            ref={createRefCallback(pageLoadingAnimationRefs, 1)}
            className="hidden md:block md:absolute top-full font-serif w-full text-right text-4xl-en leading-none"
          >
            2025
          </span>
        </p>

        {/* hero-text */}
        <div
          ref={heroTextRef}
          className="sp-wrapper mb-48 md:mb-0 col-span-full row-start-10 self-end -row-end-1 flex justify-between items-end"
        >
          <p className="grid">
            <span
              ref={createRefCallback(pageLoadingAnimationRefs, 2)}
              className="font-serif italic text-xs md:text-base"
            >
              My name is
            </span>
            <span
              ref={createRefCallback(pageLoadingAnimationRefs, 3)}
              className="text-2xl md:text-4xl font-bold"
            >
              福沢コウ
            </span>
            <span
              ref={createRefCallback(pageLoadingAnimationRefs, 4)}
              className="font-bold text-2xl-en md:text-4xl-en leading-none"
            >
              KOH FUKUZAWA
            </span>
          </p>
          <div
            ref={createRefCallback(pageLoadingAnimationRefs, 5)}
            className="hidden md:flex items-center gap-2"
          >
            <div className="rounded-full grid place-items-center">
              <div className="w-0.5 sm:w-1 h-2 bg-foreground rounded-full animate-bounce"></div>
            </div>
            <p className="font-serif text-2xl-en leading-none">Scroll</p>
          </div>
        </div>
      </div>
    </section>
  );
}
