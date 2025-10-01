/**
 * ヒーローセクションのアニメーション進行度の定数
 * スクロールトリガーのprogressに基づいてアニメーションを制御
 */
export const ANIMATION_CONSTANTS = {
  // Hero first animation
  HERO_FIRST_START: 0,
  HERO_FIRST_END: 0.044,

  // Hero1 animation
  HERO1_TITLE_START: 0.09,
  HERO1_TITLE_END: 0.14,
  HERO1_TEXT_START: 0.13,
  HERO1_TEXT_END: 0.16,
  HERO1_SUBTITLE_START: 0.13,
  HERO1_SUBTITLE_END: 0.18,
  HERO1_FADE_START: 0.25,
  HERO1_FADE_END: 0.314,

  // Hero2 animation
  HERO2_END_START: 0.718,
  HERO2_END_END: 0.668,
  HERO2_1_1_START: 0.365,
  HERO2_1_1_END: 0.41,
  HERO2_1_2_START: 0.38,
  HERO2_1_2_END: 0.43,
  HERO2_1_END_START: 0.47,
  HERO2_1_END_END: 0.51,
  HERO2_2_START: 0.53,
  HERO2_2_END: 0.59,

  // Hero3 animation
  HERO3_START_START: 0.77,
  HERO3_START_END: 0.87,
  HERO3_END_START: 0.9,
  HERO3_END_END: 0.95,
  HERO3_TEXT_START: 0.77,
  HERO3_TEXT_END: 0.82,
  HERO3_SCENE_START: 0.95,
  HERO3_SCENE_END: 1,
} as const;

/**
 * ヒーローセクションのアニメーション値の定数
 * アニメーションの最大値や計算に使用する除数など
 */
export const ANIMATION_VALUES = {
  LETTER_SPACING_MAX: 30,
  Y_PERCENT_MAX: 200,
  SCALE_DIVISOR: 2,
  HERO3_TEXT_STAGGER: 0.01,
} as const;
