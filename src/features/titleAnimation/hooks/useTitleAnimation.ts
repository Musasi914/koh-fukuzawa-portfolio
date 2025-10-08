import { useCallback, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { calculateAnimationProgress } from "@/utils/manageProgress";

export type TitleAnimationConfig = {
  titleStart: number;
  titleEnd: number;
  titleTextStart: number;
  titleTextEnd: number;
  subtitleStart: number;
  subtitleEnd: number;
  staggerDelay?: number;
  textStaggerDelay?: number;
};

export type TitleAnimationRefs = {
  titleRef: React.RefObject<HTMLHeadingElement | null>;
  titleTextRef: React.RefObject<HTMLParagraphElement | null>;
  subtitleRef: React.RefObject<HTMLParagraphElement | null>;
  hgroupRef?: React.RefObject<HTMLDivElement | null>;
};

export type TitleAnimationConstants = {
  hgroupStart?: number;
  hgroupEnd?: number;
};

/**
 * タイトルアニメーションを管理するカスタムフック
 * @param config タイトルアニメーションの設定
 * @param refs タイトル関連のref
 * @param constants 追加の定数（hgroup等）
 * @returns タイトルアニメーション更新関数
 */
export const useTitleAnimation = (
  config: TitleAnimationConfig,
  refs: TitleAnimationRefs,
  constants?: TitleAnimationConstants
) => {
  const titleSplitTextRef = useRef<SplitText | null>(null);
  const titleSplitSubTitleRef = useRef<SplitText | null>(null);

  const initializeTitleAnimation = useCallback(() => {
    // 必要なrefの存在確認
    if (
      !refs.titleRef.current ||
      !refs.titleTextRef.current ||
      !refs.subtitleRef.current
    ) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // SplitTextの初期化
      titleSplitTextRef.current = SplitText.create(refs.titleRef.current, {
        type: "chars",
      });
      titleSplitSubTitleRef.current = SplitText.create(
        refs.subtitleRef.current,
        {
          type: "chars",
        }
      );

      // 初期状態の設定
      gsap.set(titleSplitTextRef.current.chars, {
        yPercent: 30,
        xPercent: 20,
        skewX: -25,
        transformOrigin: "left bottom",
        opacity: 0,
      });
      gsap.set(refs.titleTextRef.current, {
        opacity: 0,
        y: 20,
      });
      gsap.set(titleSplitSubTitleRef.current.chars, {
        yPercent: 50,
        xPercent: 10,
        skewX: -25,
        transformOrigin: "left bottom",
        opacity: 0,
      });
    });
  }, [refs]);

  const updateTitleAnimation = useCallback(
    (progress: number) => {
      // 入力値の検証
      if (typeof progress !== "number" || isNaN(progress)) {
        return;
      }

      if (!titleSplitTextRef.current || !titleSplitSubTitleRef.current) {
        return;
      }

      // タイトル文字のアニメーション
      for (const [index, char] of titleSplitTextRef.current.chars.entries()) {
        const titleProgress = calculateAnimationProgress(
          progress,
          config.titleStart + index * (config.staggerDelay || 0.002),
          config.titleEnd + index * (config.staggerDelay || 0.002)
        );
        gsap.set(char, {
          yPercent: (1 - titleProgress) * 30,
          xPercent: (1 - titleProgress) * 20,
          skewX: (1 - titleProgress) * -25,
          opacity: titleProgress,
        });
      }

      // タイトルテキストのアニメーション
      const titleTextProgress = calculateAnimationProgress(
        progress,
        config.titleTextStart,
        config.titleTextEnd
      );
      gsap.set(refs.titleTextRef.current, {
        opacity: titleTextProgress,
        y: (1 - titleTextProgress) * 20,
      });

      // サブタイトルのアニメーション
      for (const [
        index,
        char,
      ] of titleSplitSubTitleRef.current.chars.entries()) {
        const subtitleProgress = calculateAnimationProgress(
          progress,
          config.subtitleStart + index * (config.staggerDelay || 0.002),
          config.subtitleEnd + index * (config.staggerDelay || 0.002)
        );
        gsap.set(char, {
          yPercent: (1 - subtitleProgress) * 50,
          xPercent: (1 - subtitleProgress) * 10,
          skewX: (1 - subtitleProgress) * -25,
          opacity: subtitleProgress,
        });
      }

      // hgroupのアニメーション（オプション）
      if (
        constants?.hgroupStart &&
        constants?.hgroupEnd &&
        refs.hgroupRef?.current
      ) {
        const hgroupProgress = calculateAnimationProgress(
          progress,
          constants.hgroupStart,
          constants.hgroupEnd
        );
        gsap.set(refs.hgroupRef.current, {
          "--progress": hgroupProgress,
        });
      }
    },
    [config, refs, constants]
  );

  const cleanup = useCallback(() => {
    if (titleSplitTextRef.current) {
      titleSplitTextRef.current.revert();
      titleSplitTextRef.current = null;
    }
    if (titleSplitSubTitleRef.current) {
      titleSplitSubTitleRef.current.revert();
      titleSplitSubTitleRef.current = null;
    }
  }, []);

  return {
    initializeTitleAnimation,
    updateTitleAnimation,
    cleanup,
  };
};
