import type { Metadata } from "next";
import {
  Noto_Sans_JP,
  Noto_Serif_JP,
  Playfair_Display,
  Schibsted_Grotesk,
} from "next/font/google";
import "./globals.css";
import LenisProvider from "@/lib/LenisProvider";
import { GoogleAnalytics } from "@next/third-parties/google";

const PlayfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const NotoSerifJP = Noto_Serif_JP({
  variable: "--font-noto-serif-jp",
  subsets: ["latin"],
});

const NotoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
});

const Grotesk = Schibsted_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "福沢コウ | Web Developer Portfolio",
  description:
    "フロントエンドエンジニア福沢コウのポートフォリオサイトです。Web制作、アニメーション、3D表現を得意とし、React・Next.js・Three.jsなどを用いた開発実績をご紹介しています。",
  keywords: [
    "フリーランス",
    "フロントエンドエンジニア",
    "ポートフォリオ",
    "福沢コウ",
    "Webデザイン",
    "Web制作",
    "アニメーション",
    "Next.js",
    "Three.js",
    "React",
    "WebGL",
    "セマンティックHTML",
  ],
  metadataBase: new URL("https://koh-fukuzawa.com"),
  openGraph: {
    title: "福沢コウ | Web Developer Portfolio",
    description:
      "フロントエンドエンジニア福沢コウのポートフォリオサイトです。Web制作、アニメーション、3D表現を得意とし、React・Next.js・Three.jsなどを用いた開発実績をご紹介しています。",
    images: "/opengraph-image.jpg",
  },
  twitter: {
    card: "summary_large_image",
    title: "福沢コウ | Web Developer Portfolio",
    description:
      "フロントエンドエンジニア福沢コウのポートフォリオサイトです。Web制作、アニメーション、3D表現を得意とし、React・Next.js・Three.jsなどを用いた開発実績をご紹介しています。",
    images: "/opengraph-image.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${PlayfairDisplay.variable} ${NotoSansJP.variable} ${NotoSerifJP.variable} ${Grotesk.variable} antialiased`}
      >
        <LenisProvider>{children}</LenisProvider>
      </body>
      <GoogleAnalytics gaId="G-HK3D70GYR3" />
    </html>
  );
}
