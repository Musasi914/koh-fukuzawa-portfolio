import { useCallback, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { calculateAnimationProgress } from "@/utils/manageProgress";

export interface TitleAnimationConfig {
  titleStart: number;
  titleEnd: number;
  titleTextStart: number;
  titleTextEnd: number;
  subtitleStart: number;
  subtitleEnd: number;
  staggerDelay?: number;
  textStaggerDelay?: number;
}

export interface TitleAnimationRefs {
  titleRef: React.RefObject<HTMLHeadingElement | null>;
  titleTextRef: React.RefObject<HTMLParagraphElement | null>;
  subtitleRef: React.RefObject<HTMLParagraphElement | null>;
  hgroupRef?: React.RefObject<HTMLDivElement | null>;
}

export interface TitleAnimationConstants {
  hgroupStart?: number;
  hgroupEnd?: number;
}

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
  const titleTextSplitTextRef = useRef<SplitText | null>(null);

  const initializeTitleAnimation = useCallback(() => {
    // 必要なrefの存在確認
    if (
      !refs.titleRef.current ||
      !refs.titleTextRef.current ||
      !refs.subtitleRef.current
    ) {
      console.warn("useTitleAnimation: Required refs not available");
      return;
    }

    try {
      // SplitTextの初期化
      titleSplitTextRef.current = SplitText.create(refs.titleRef.current, {
        type: "chars",
      });
      titleTextSplitTextRef.current = SplitText.create(
        refs.titleTextRef.current,
        {
          type: "lines",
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
      gsap.set(titleTextSplitTextRef.current.lines, {
        opacity: 0,
        yPercent: 100,
      });
      gsap.set(refs.subtitleRef.current, {
        opacity: 0,
        yPercent: 80,
        xPercent: 20,
        skewX: -25,
        transformOrigin: "left bottom",
      });
    } catch (error) {
      console.error(
        "useTitleAnimation: Error initializing title animation",
        error
      );
    }
  }, [refs]);

  const updateTitleAnimation = useCallback(
    (progress: number) => {
      // 入力値の検証
      if (typeof progress !== "number" || isNaN(progress)) {
        console.warn(
          "useTitleAnimation: Invalid progress value provided",
          progress
        );
        return;
      }

      if (!titleSplitTextRef.current || !titleTextSplitTextRef.current) {
        console.warn("useTitleAnimation: SplitText not initialized");
        return;
      }

      try {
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
        for (const [
          index,
          line,
        ] of titleTextSplitTextRef.current.lines.entries()) {
          const titleTextProgress = calculateAnimationProgress(
            progress,
            config.titleTextStart + index * (config.textStaggerDelay || 0.004),
            config.titleTextEnd + index * (config.textStaggerDelay || 0.004)
          );
          gsap.set(line, {
            opacity: titleTextProgress,
            yPercent: (1 - titleTextProgress) * 100,
          });
        }

        // サブタイトルのアニメーション
        const subtitleProgress = calculateAnimationProgress(
          progress,
          config.subtitleStart,
          config.subtitleEnd
        );
        gsap.set(refs.subtitleRef.current, {
          opacity: subtitleProgress,
          yPercent: (1 - subtitleProgress) * 80,
          xPercent: (1 - subtitleProgress) * 20,
          skewX: (1 - subtitleProgress) * -25,
        });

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
      } catch (error) {
        console.error(
          "useTitleAnimation: Error updating title animation",
          error
        );
      }
    },
    [config, refs, constants]
  );

  const cleanup = useCallback(() => {
    if (titleSplitTextRef.current) {
      titleSplitTextRef.current.revert();
      titleSplitTextRef.current = null;
    }
    if (titleTextSplitTextRef.current) {
      titleTextSplitTextRef.current.revert();
      titleTextSplitTextRef.current = null;
    }
  }, []);

  return {
    initializeTitleAnimation,
    updateTitleAnimation,
    cleanup,
  };
};
