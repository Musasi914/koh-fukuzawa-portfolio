import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { RefObject, useRef } from "react";
import { getMap } from "@/utils/mapRefs";

type UseHeroLoadingAnimationProps = {
  isPageLoading: boolean;
  heroTitleRef: RefObject<HTMLHeadingElement | null>;
  pageLoadingAnimationRefs: RefObject<Map<number, HTMLSpanElement> | null>;
};

/**
 * ヒーローセクションのローディング完了アニメーションを管理するフック
 */
export function useHeroLoadingAnimation({
  isPageLoading,
  heroTitleRef,
  pageLoadingAnimationRefs,
}: UseHeroLoadingAnimationProps) {
  const heroTitleSplit = useRef<SplitText | null>(null);

  // ローディング完了準備（文字分割とセットアップ）
  useGSAP(() => {
    heroTitleSplit.current = SplitText.create(heroTitleRef.current, {
      type: "chars",
    });
    gsap.set(heroTitleSplit.current.chars, {
      yPercent: 100,
    });

    gsap.set(Array.from(getMap(pageLoadingAnimationRefs).values()), {
      yPercent: 100,
      opacity: 0,
    });
  }, []);

  // ローディング完了アニメーション
  useGSAP(() => {
    if (!isPageLoading && heroTitleSplit.current) {
      gsap.fromTo(
        heroTitleSplit.current.chars,
        {
          yPercent: 100,
        },
        {
          yPercent: 0,
          stagger: 0.05,
        }
      );
      gsap.fromTo(
        Array.from(getMap(pageLoadingAnimationRefs).values()),
        {
          yPercent: 100,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          delay: 0.3,
          stagger: 0.05,
        }
      );
    }
  }, [isPageLoading]);

  return { heroTitleSplit };
}
