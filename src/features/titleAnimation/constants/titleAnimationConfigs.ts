import { TitleAnimationConfig } from "../hooks/useTitleAnimation";

/**
 * 各セクション用のタイトルアニメーション設定
 */
export const TITLE_ANIMATION_CONFIGS = {
  HERO: {
    titleStart: 0.09,
    titleEnd: 0.14,
    titleTextStart: 0.15,
    titleTextEnd: 0.18,
    subtitleStart: 0.13,
    subtitleEnd: 0.18,
    staggerDelay: 0.002,
    textStaggerDelay: 0.004,
  } as const satisfies TitleAnimationConfig,

  ABOUT: {
    titleStart: 0.08,
    titleEnd: 0.13,
    titleTextStart: 0.13,
    titleTextEnd: 0.16,
    subtitleStart: 0.11,
    subtitleEnd: 0.14,
    staggerDelay: 0.002,
    textStaggerDelay: 0.004,
  } as const satisfies TitleAnimationConfig,

  SKILLS: {
    titleStart: 0.077,
    titleEnd: 0.11,
    titleTextStart: 0.11,
    titleTextEnd: 0.15,
    subtitleStart: 0.13,
    subtitleEnd: 0.16,
    staggerDelay: 0.002,
    textStaggerDelay: 0.004,
  } as const satisfies TitleAnimationConfig,

  DEMOS: {
    titleStart: 0.085,
    titleEnd: 0.13,
    titleTextStart: 0.14,
    titleTextEnd: 0.18,
    subtitleStart: 0.16,
    subtitleEnd: 0.19,
    staggerDelay: 0.004,
    textStaggerDelay: 0.008,
  } as const satisfies TitleAnimationConfig,
} as const;

/**
 * 各セクション用の追加定数（hgroup等）
 */
export const TITLE_ANIMATION_CONSTANTS = {
  ABOUT: {
    hgroupStart: 0.25,
    hgroupEnd: 0.315,
  },
  SKILLS: {
    hgroupStart: 0.29,
    hgroupEnd: 0.385,
  },
  DEMOS: {
    hgroupStart: 0.41,
    hgroupEnd: 0.3,
  },
} as const;
