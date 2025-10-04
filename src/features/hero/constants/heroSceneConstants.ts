/**
 * ヒーローシーンの定数
 */

// パーティクル数
export const POINT_COUNT = {
  DESKTOP: 800,
  MOBILE: 200,
};

/**
 * カメラアニメーションの進行度定数
 */
export const CAMERA_ANIMATION = {
  // カメラZ位置のアニメーション範囲
  POSITION_Z_START: 0,
  POSITION_Z_END: 0.7,

  // カメラY位置のアニメーション範囲
  POSITION_Y_START: 0.7,
  POSITION_Y_END: 1,

  // ノイズ減衰のアニメーション範囲
  NOISE_DECAY_START: 0.1,
  NOISE_DECAY_END: 1,
} as const;

/**
 * カメラ位置の定数
 */
export const CAMERA_POSITION = {
  INITIAL_Y: 10,
  INITIAL_Z: 40,
  MAX_Z: 60,
  Y_OFFSET: 2,
  Y_RANGE: 10,
} as const;

/**
 * 回転速度の定数
 */
export const ROTATION_SPEED = {
  GROUP: 0.2,
  POINTS: 0.05,
} as const;

/**
 * シーンの色設定
 */
export const SCENE_COLORS = {
  FOG: "#230e05",
  BACKGROUND: "#230e05",
  GRID_CELL: "#5a5a5a",
} as const;

/**
 * グリッドの設定
 */
export const GRID_CONFIG = {
  ARGS: [20, 20] as [number, number],
  FADE_DISTANCE: 10,
  FADE_FROM: 0,
  CELL_SIZE: 0.5,
  CELL_THICKNESS: 2.0,
  SECTION_SIZE: 0,
} as const;
