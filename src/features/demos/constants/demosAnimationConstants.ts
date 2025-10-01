/**
 * Demosセクションのアニメーション進行度定数
 */
export const DEMOS_ANIMATION_CONSTANTS = {
  // 説明文の透明度
  DESCRIPTION_OPACITY_START: 0.51,
  DESCRIPTION_OPACITY_END: 0.52,
  DESCRIPTION_OPACITY_FADE_START: 0.88,
  DESCRIPTION_OPACITY_FADE_END: 0.89,

  // シーン進行度
  SCENE_PROGRESS_START: 0.9,
  SCENE_PROGRESS_END: 1,
} as const;

/**
 * 説明文表示の閾値
 * スクロール進行度に応じて表示する説明文のインデックスを決定
 */
export const DESCRIPTION_THRESHOLDS = [
  { max: 0.567, index: 0 },
  { max: 0.622, index: 1 },
  { max: 0.675, index: 2 },
  { max: 0.73, index: 3 },
  { max: 0.782, index: 4 },
  { max: 0.838, index: 5 },
  { max: 1, index: 6 },
] as const;
