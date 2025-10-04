export type DemoItem = {
  id: number;
  title: string;
  description: string;
  technologies: string;
  githubUrl?: string;
  videoUrl: string;
  posterUrl: string;
};

export const DEMOS_DATA: DemoItem[] = [
  {
    id: 0,
    title: "3Dモデル表現とクリエイティブなモーダルメニューの実装練習",
    description:
      "3Dモデルがページトップに表示された、シンプルなデザインのポートフォリオデモサイト",
    technologies:
      "React, Next.js, TS, React-Three-Fiber, GSAP, TailwindCSS, Lenis",
    githubUrl: "https://github.com/Musasi914/awaaards-like",
    videoUrl: "/demos/awwwards.webm",
    posterUrl: "/demos/poster/awwwards.webp",
  },
  {
    id: 1,
    title: "Three.js GPGPU の練習",
    description: "マウスカーソルに追従して水面が揺れる",
    technologies: "Three.js",
    videoUrl: "/demos/water.webm",
    posterUrl: "/demos/poster/water.webp",
  },
  {
    id: 2,
    title: "Next.jsの復習 / スクワークルデザイン",
    description: "美しい画像が効果的に動くリゾートホテルデモサイト",
    technologies: "React, Next.js, TS, TailwindCSS, Lenis",
    githubUrl: "https://github.com/Musasi914/hotel-visually",
    videoUrl: "/demos/perl.webm",
    posterUrl: "/demos/poster/perl.webp",
  },
  {
    id: 3,
    title: "スクロールアニメーション練習、shadcn/uiの試用",
    description: "スクロールでコンテンツがダイナミックに表示されるデモサイト",
    technologies: "React, TS, TailwindCSS, GSAP, Lenis",
    githubUrl: "https://github.com/Musasi914/lenis-copy",
    videoUrl: "/demos/leniscopy.webm",
    posterUrl: "/demos/poster/leniscopy.webp",
  },
  {
    id: 4,
    title: "ロゴから商品へと移動するパーティクル",
    description:
      "最初はロゴの形を象るパーティクルが移動して、靴のモデルが現れる",
    technologies: "Three.js",
    videoUrl: "/demos/morph.webm",
    posterUrl: "/demos/poster/morph.webp",
  },
  {
    id: 5,
    title: "CSS疑似3D、MPAページ遷移アニメーション",
    description:
      "ヒーローセクションのアニメーションがページ下部のリスト表示に移行する",
    technologies: "HTML, CSS, TS, GSAP, swup",
    githubUrl: "https://github.com/Musasi914/eduardbodak",
    videoUrl: "/demos/edu.webm",
    posterUrl: "/demos/poster/edu.webp",
  },
  {
    id: 6,
    title: "GSAP、Three.jsを用いた商品紹介デモサイト",
    description:
      "3Dのモデルとスクロールアニメーションを用いた商品紹介デモサイト",
    technologies: "HTML, CSS, TS, GSAP, Three.js",
    githubUrl: "https://github.com/Musasi914/sofi",
    videoUrl: "/demos/axe.webm",
    posterUrl: "/demos/poster/axe.webp",
  },
];
