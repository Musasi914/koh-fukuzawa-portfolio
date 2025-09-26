import { useCallback } from "react";
import gsap from "gsap";
import { calculateAnimationProgress } from "@/utils/manageProgress";

export interface ProgressBarConfig {
  foregroundStart: number;
  foregroundEnd: number;
  colorChangeStart: number;
  colorChangeEnd: number;
}

/**
 * プログレスバーの更新を管理するカスタムフック
 * @param config プログレスバーの設定
 * @returns プログレスバー更新関数
 */
export const useProgressBar = (config: ProgressBarConfig) => {
  const updateProgressBar = useCallback(
    (progress: number) => {
      // 入力値の検証
      if (typeof progress !== "number" || isNaN(progress)) {
        console.warn(
          "useProgressBar: Invalid progress value provided",
          progress
        );
        return;
      }

      // プログレスバー要素の存在確認
      const barForegroundElement = document.querySelector("#bar-foreground");
      if (!barForegroundElement) {
        console.warn("useProgressBar: #bar-foreground element not found");
        return;
      }

      try {
        // プログレスバーの幅を更新
        const barForegroundProgress = calculateAnimationProgress(
          progress,
          config.foregroundStart,
          config.foregroundEnd
        );

        gsap.set(barForegroundElement, {
          width: barForegroundProgress * 100 + "%",
        });

        // プログレスバーの色変更アニメーション
        const barForegroundColorChangeProgress = calculateAnimationProgress(
          progress,
          config.colorChangeStart,
          config.colorChangeEnd
        );

        gsap.set(barForegroundElement, {
          opacity: 1 - barForegroundColorChangeProgress,
        });

        // プログレスバーのリセット処理
        if (progress > config.colorChangeEnd) {
          gsap.set(barForegroundElement, {
            width: 0,
            opacity: 1,
          });
        }
      } catch (error) {
        console.error("useProgressBar: Error updating progress bar", error);
      }
    },
    [config]
  );

  return { updateProgressBar };
};
