import { SkillName } from "./skills";

export type SkillSectionData = {
  id: number;
  title: string;
  subtitle: string;
  description: string[];
  navigation: {
    left: {
      skill: SkillName;
      label: string;
      index: number;
    };
    right: {
      skill: SkillName;
      label: string;
      index: number;
    };
  };
  image: string;
  imageHeight: number;
};

export const SKILL_SECTIONS: readonly SkillSectionData[] = [
  {
    id: 0,
    title: "HTML",
    subtitle: "アクセシビリティ 内部SEO PHP EJS",
    description: [
      "タグ・要素の使い方は本当に適切か、アクセシブルであるか、最適なマークアップとは何かを常に考えています。",
      "チームで開発をしていたため、みやすさや保守性の高さも意識し、「誰にとっても扱いやすいコード」を心がけています。",
    ],
    navigation: {
      left: { skill: "table", label: "デスク周り", index: 8 },
      right: { skill: "css", label: "CSS", index: 1 },
    },
    image: "/skills/sp/html.webp",
    imageHeight: 102,
  },
  {
    id: 1,
    title: "CSS",
    subtitle: "CSS設計 SCSS CSSModules TailwindCSS",
    description: [
      "より短い記述で実現できないかなあと考えるのが楽しいです。前職では古い書き方に触れることが多く、CSSの進化に遅れると非効率的な書き方を続けることになると感じています。",
      "技術評論社「CSS設計完全ガイド」を読まずにwebで仕事はできないと考えています。",
    ],
    navigation: {
      left: { skill: "html", label: "HTML", index: 0 },
      right: { skill: "ts", label: "TypeScript", index: 2 },
    },
    image: "/skills/sp/css.webp",
    imageHeight: 89,
  },
  {
    id: 2,
    title: "JavaScript / TypeScript",
    subtitle: "JavaScript TypeScript Node.js Express",
    description: [
      "web上で様々なことを実現でき、大好きです。今後もさらに理解を深め探求したいと思っています。",
      "オブジェクト指向に取り組んだり、クリーンコードを意識してから、コードを書くことがさらに楽しくなりました。",
    ],
    navigation: {
      left: { skill: "css", label: "CSS", index: 1 },
      right: { skill: "react", label: "React / Next.js", index: 3 },
    },
    image: "/skills/sp/ts.webp",
    imageHeight: 75,
  },
  {
    id: 3,
    title: "React / Next.js",
    subtitle: "React Next.js microCMS Prisma",
    description: [
      "新しい技術を学ぶ際はフレームワークやライブラリを使わないため、何度か学び直しをしていますが、その便利さに毎回驚かされています。",
      "書籍やUDEMYを中心に勉強していましたが、最近は海外のYouTubeが解説・実例ともに豊富であることに気づきました。",
    ],
    navigation: {
      left: { skill: "ts", label: "TypeScript", index: 2 },
      right: { skill: "webgl", label: "3D / Animation", index: 4 },
    },
    image: "/skills/sp/react.webp",
    imageHeight: 118,
  },
  {
    id: 4,
    title: "3D / アニメーション",
    subtitle: "WebGL Three.js GSAP react-three-fiber",
    description: [
      "Web業界に入った当初から、これらの技術の習得を掲げ、勉強ルートを築いてきました。",
      "まだまだ学習中ではありますが、シェーダーをより深く理解し、複雑で多彩な3D表現が実装できるようになることを目標とし、継続的に挑戦していきます。",
    ],
    navigation: {
      left: { skill: "react", label: "React / Next.js", index: 3 },
      right: { skill: "house", label: "家のモデル", index: 5 },
    },
    image: "/skills/sp/3d.webp",
    imageHeight: 102,
  },
  {
    id: 5,
    title: "家のモデル",
    subtitle: "Blender",
    description: [
      "Blenderはチュートリアル程度の経験しかありませんが、ベイク機能の軽量さに感動し、「ぜひポートフォリオに活かしたい」と思い、このミニ家モデルを制作しました。このモデル自体も1MB未満に収めており、Web上での軽快な表示を意識しています。",
    ],
    navigation: {
      left: { skill: "webgl", label: "3D / Animation", index: 4 },
      right: { skill: "hobby", label: "趣味", index: 6 },
    },
    image: "/skills/sp/house.webp",
    imageHeight: 154,
  },
  {
    id: 6,
    title: "趣味",
    subtitle: "映画・アニメ・小説家になろう・配信者・温泉",
    description: [
      "常にアニメやゲームの配信等を流し見しています。映画や温泉も好きですが、行くときは必ず「人が少ない」ことが条件です。",
      "活動名の福沢コウという名前は好きなアニメ「マリア様がみてる」と「クロスゲーム」の主人公からとっています。",
    ],
    navigation: {
      left: { skill: "house", label: "家のモデル", index: 5 },
      right: { skill: "baseballBat", label: "野球", index: 7 },
    },
    image: "/skills/sp/anime.webp",
    imageHeight: 135,
  },
  {
    id: 7,
    title: "野球",
    subtitle: "野球バット YouTube キャッチボール",
    description: [
      "野球経験者ではないですが、2015年頃から暇があれば大谷翔平選手の活躍をYouTubeで見ています。メジャーで活躍する姿を見るのが生きがいです。",
      "最近はキャッチボールをしてバッティングセンターに行った後、温泉で汗を流しています。",
    ],
    navigation: {
      left: { skill: "hobby", label: "趣味", index: 6 },
      right: { skill: "table", label: "デスク周り", index: 8 },
    },
    image: "/skills/sp/bat.webp",
    imageHeight: 119,
  },
  {
    id: 8,
    title: "デスク周り",
    subtitle: "PC キーボード マウス",
    description: [
      "Web制作を学習し始めてすぐ、思い切ってMacBookAirを買いました。振り返ると後先を考えない買い物でしたが、決意を形にできた良い選択だったと思います。",
      "カフェや図書館へ持ち運ぶので、キーボードはコンパクトなものを使っています。",
    ],
    navigation: {
      left: { skill: "baseballBat", label: "野球", index: 7 },
      right: { skill: "html", label: "HTML", index: 0 },
    },
    image: "/skills/sp/table.webp",
    imageHeight: 137,
  },
] as const;
