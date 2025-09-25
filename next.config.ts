import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 実験的機能でパフォーマンス向上
  experimental: {
    optimizePackageImports: [
      "@react-three/fiber",
      "@react-three/drei",
      "three",
      "gsap",
    ],
  },

  // パワードバイ
  poweredByHeader: false,
};

export default nextConfig;
