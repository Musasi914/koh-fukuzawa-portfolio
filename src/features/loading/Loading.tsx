"use client";

import { useStore } from "@/store/store";
import { useGSAP } from "@gsap/react";
import { useProgress } from "@react-three/drei";
import gsap from "gsap";
import { useEffect, useRef } from "react";

export default function Loading() {
  const isPageLoading = useStore((state) => state.isPageLoading);
  const setIsPageLoading = useStore((state) => state.setIsPageLoading);
  const loadingRef = useRef<HTMLDivElement>(null);
  const { loaded } = useProgress();

  // 実際のリソース数に基づく固定値での計算
  const actualTotal = 32; // 実際に読み込まれるリソース数
  const loadingProgress = Math.min((loaded / actualTotal) * 100, 100);

  // ローディング進行
  useEffect(() => {
    if (loaded >= actualTotal && isPageLoading) {
      setIsPageLoading(false);
    }
  }, [loaded, actualTotal, isPageLoading, setIsPageLoading]);

  // スクロール制御
  useEffect(() => {
    if (isPageLoading) {
      // ローディング中はスクロール禁止
      document.body.style.overflow = "hidden";
    } else {
      // ローディング完了時にスクロール有効化
      document.body.style.overflow = "unset";
    }

    // クリーンアップ関数
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isPageLoading]);

  // ローディング完了時のアニメーション
  useGSAP(() => {
    if (!isPageLoading) {
      gsap.to(loadingRef.current, {
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        delay: 1,
        onComplete: () => {
          if (loadingRef.current) {
            loadingRef.current.style.display = "none";
          }
        },
      });
    }
  }, [isPageLoading]);

  return (
    <div
      ref={loadingRef}
      className="fixed inset-0 bg-background z-50 grid justify-items-center content-center"
    >
      <p className="font-serif text-2xl">Hello</p>
      <p>{Math.round(loadingProgress)}%</p>
      <div className="bg-accent-dark w-11/12 max-w-3xs h-2">
        <div
          className="bg-accent h-full transition-all origin-left"
          style={{ transform: `scaleX(${loadingProgress}%)` }}
        ></div>
      </div>
      {/* <div>
        <a href="#hero">hero</a>
        <a href="#about">about</a>
        <a href="#skills">skills</a>
        <a href="#demos">demos</a>
        <a href="#contact">contact</a>
      </div> */}
    </div>
  );
}
