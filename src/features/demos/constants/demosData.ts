export interface DemoItem {
  id: number;
  title: string;
  technologies: string;
  githubUrl?: string;
}

export const DEMOS_DATA: DemoItem[] = [
  {
    id: 0,
    title: "3Dモデル表現とインタラクティブメニューの実装練習",
    technologies: "React, Next.js, TS, React-Three-Fiber, GSAP, TailwindCSS, Lenis",
    githubUrl: "https://github.com/Musasi914/awaaards-like"
  },
  {
    id: 1,
    title: "Three.js GPGPU の練習",
    technologies: "Three.js"
  },
  {
    id: 2,
    title: "半年ぶりNext.jsの復習",
    technologies: "React, Next.js, TS, TailwindCSS, lenis",
    githubUrl: "https://github.com/Musasi914/hotel-visually"
  },
  {
    id: 3,
    title: "GSAP練習、shadcn/uiの試用",
    technologies: "React, TS, TailwindCSS, GSAP, Lenis",
    githubUrl: "https://github.com/Musasi914/lenis-copy"
  },
  {
    id: 4,
    title: "ロゴ→商品へとパーティクル移動",
    technologies: "Three.js"
  },
  {
    id: 5,
    title: "GSAP練習、MPA のページ遷移アニメーション",
    technologies: "HTML, CSS, TS, GSAP, swup",
    githubUrl: "https://github.com/Musasi914/eduardbodak"
  },
  {
    id: 6,
    title: "GSAP、Three.jsを用いた初のサイト模写",
    technologies: "HTML, CSS, TS, GSAP, Three.js",
    githubUrl: "https://github.com/Musasi914/sofi"
  }
];
