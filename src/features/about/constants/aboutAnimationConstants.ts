/**
 * Aboutセクションのアニメーション進行度の定数
 * スクロールトリガーのprogressに基づいてアニメーションを制御
 */
export const ANIMATION_CONSTANTS = {
  // Main content animation
  MAIN_TEXT1_START: 0.38,
  MAIN_TEXT1_END: 0.42,
  ABOUT1_SHOW_START: 0.39,
  ABOUT1_SHOW_END: 0.43,
  ABOUT2_SHOW_START: 0.4,
  ABOUT2_SHOW_END: 0.44,
  MAIN_TEXT2_START: 0.55,
  MAIN_TEXT2_END: 0.59,
  MAIN_TEXT3_START: 0.72,
  MAIN_TEXT3_END: 0.76,

  // About feed animation
  ABOUT_OPACITY_START: 0.88,
  ABOUT_OPACITY_END: 0.936,
  SCENE_PROGRESS_START: 0.93,
  SCENE_PROGRESS_END: 0.98,
} as const;
