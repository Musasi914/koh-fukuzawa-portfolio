import { ProgressBarConfig } from "@/features/progressBar/hooks/useProgressBar";

/**
 * 各セクション用のプログレスバー設定
 */
export const PROGRESS_BAR_CONFIGS = {
  HERO: {
    foregroundStart: 0,
    foregroundEnd: 0.9,
    colorChangeStart: 0.9,
    colorChangeEnd: 0.96,
  } as const satisfies ProgressBarConfig,

  ABOUT: {
    foregroundStart: 0.1,
    foregroundEnd: 0.9,
    colorChangeStart: 0.9,
    colorChangeEnd: 0.96,
  } as const satisfies ProgressBarConfig,

  SKILLS: {
    foregroundStart: 0.51,
    foregroundEnd: 0.8,
    colorChangeStart: 0.8,
    colorChangeEnd: 0.96,
  } as const satisfies ProgressBarConfig,

  DEMOS: {
    foregroundStart: 0.51,
    foregroundEnd: 0.85,
    colorChangeStart: 0.86,
    colorChangeEnd: 0.96,
  } as const satisfies ProgressBarConfig,
} as const;
