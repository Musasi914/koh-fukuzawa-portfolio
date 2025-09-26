// スキル名のマッピング
export const SKILL_NAMES = [
  "html",
  "css",
  "ts",
  "react",
  "webgl",
  "house",
  "hobby",
  "baseballBat",
  "table",
] as const;

export type SkillName = (typeof SKILL_NAMES)[number];

export const SKILL_LIST = [
  {
    tag: SKILL_NAMES[0],
    itemName: "HTML",
  },
  {
    tag: SKILL_NAMES[1],
    itemName: "CSS",
  },
  {
    tag: SKILL_NAMES[2],
    itemName: "TypeScript",
  },
  {
    tag: SKILL_NAMES[3],
    itemName: "React / Next.js",
  },
  {
    tag: SKILL_NAMES[4],
    itemName: "3D / アニメーション",
  },
  {
    tag: SKILL_NAMES[5],
    itemName: "家のモデル",
  },
  {
    tag: SKILL_NAMES[6],
    itemName: "趣味",
  },
  {
    tag: SKILL_NAMES[7],
    itemName: "野球",
  },
  {
    tag: SKILL_NAMES[8],
    itemName: "デスク周り",
  },
] as const;
