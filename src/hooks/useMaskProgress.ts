import { useEffect, useRef } from "react";

interface UseMaskProgressOptions {
  /**
   * アニメーションの開始値（0-100）
   */
  startValue?: number;
  /**
   * アニメーションの終了値（0-100）
   */
  endValue?: number;
  /**
   * アニメーションの持続時間（ミリ秒）
   */
  duration?: number;
  /**
   * アニメーションの遅延時間（ミリ秒）
   */
  delay?: number;
  /**
   * イージング関数
   */
  easing?: "linear" | "ease-in" | "ease-out" | "ease-in-out";
  /**
   * スクロール位置に基づくアニメーションの有効化
   */
  scrollBased?: boolean;
  /**
   * スクロールベースの場合のトリガー要素
   */
  triggerElement?: HTMLElement | null;
}

export const useMaskProgress = (options: UseMaskProgressOptions = {}) => {
  const {
    startValue = 0,
    endValue = 100,
    duration = 1000,
    delay = 0,
    easing = "ease-out",
    scrollBased = false,
    triggerElement = null,
  } = options;

  const progressRef = useRef<number>(startValue);
  const animationRef = useRef<number>(0);

  // イージング関数
  const getEasing = (t: number): number => {
    switch (easing) {
      case "linear":
        return t;
      case "ease-in":
        return t * t;
      case "ease-out":
        return 1 - (1 - t) * (1 - t);
      case "ease-in-out":
        return t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
      default:
        return t;
    }
  };

  // アニメーション実行
  const animate = (onComplete?: () => void) => {
    const startTime = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = getEasing(progress);

      const currentValue = startValue + (endValue - startValue) * easedProgress;
      progressRef.current = currentValue;

      // CSS変数を更新
      document.documentElement.style.setProperty(
        "--progress",
        currentValue.toString()
      );

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(updateProgress);
      } else {
        onComplete?.();
      }
    };

    setTimeout(() => {
      updateProgress();
    }, delay);
  };

  // スクロールベースのアニメーション
  useEffect(() => {
    if (!scrollBased || !triggerElement) return;

    const handleScroll = () => {
      const rect = triggerElement.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // 要素が画面に入った時の進捗を計算
      if (rect.top <= windowHeight && rect.bottom >= 0) {
        const progress = Math.max(
          0,
          Math.min(
            100,
            ((windowHeight - rect.top) / (windowHeight + rect.height)) * 100
          )
        );

        progressRef.current = progress;
        document.documentElement.style.setProperty(
          "--progress",
          progress.toString()
        );
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // 初期状態を設定

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrollBased, triggerElement]);

  // クリーンアップ
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // 手動でプログレスを設定
  const setProgress = (value: number) => {
    const clampedValue = Math.max(0, Math.min(100, value));
    progressRef.current = clampedValue;
    document.documentElement.style.setProperty(
      "--progress",
      clampedValue.toString()
    );
  };

  // アニメーションをリセット
  const reset = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    setProgress(startValue);
  };

  return {
    progress: progressRef.current,
    animate,
    setProgress,
    reset,
  };
};
