import type { Metadata } from "next";
import {
  Noto_Sans_JP,
  Noto_Serif_JP,
  Playfair_Display,
  Roboto,
} from "next/font/google";
import "./globals.css";
import LenisProvider from "@/lib/LenisProvider";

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

const RobotoFont = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Koh Fukuzawa's Portfolio",
  description:
    "3Dとアニメーションに強いフロントエンドエンジニア、フリーランサー福沢コウ Koh Fukuzawa のポートフォリオサイトです。",
  keywords: [
    "フリーランサー",
    "福沢コウ",
    "Koh Fukuzawa",
    "フロントエンドエンジニア",
    "3D",
    "アニメーション",
    "ポートフォリオ",
    "Web制作",
    "フロントエンド",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${PlayfairDisplay.variable} ${NotoSansJP.variable} ${NotoSerifJP.variable} ${RobotoFont.variable}  antialiased`}
      >
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
