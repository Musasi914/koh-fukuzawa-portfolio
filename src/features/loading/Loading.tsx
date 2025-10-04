"use client";

import { useLenis } from "@/lib/LenisProvider";
import { useStore } from "@/store/store";
import { useGSAP } from "@gsap/react";
import { useProgress } from "@react-three/drei";
import gsap from "gsap";
import { useEffect, useMemo, useRef, useState } from "react";

export default function Loading() {
  const isPageLoading = useStore((state) => state.isPageLoading);
  const setIsPageLoading = useStore((state) => state.setIsPageLoading);
  const loadingRef = useRef<HTMLDivElement>(null);
  const { loaded } = useProgress();
  console.log(loaded);
  const [isWindowLoaded, setIsWindowLoaded] = useState(false);

  // ローディングバー
  const loadingBarRef = useRef<HTMLDivElement>(null);
  const loadingProgressRef = useRef<HTMLSpanElement>(null);

  // デバイスに応じてリソース数が異なる
  // SP (< 768px): 17リソース（動画が3Dシーンで読み込まれない）
  // PC/Tablet (>= 768px): 34リソース（全リソース）
  const ACTUAL_TOTAL = useMemo(() => {
    if (typeof window === "undefined") return 35;
    return window.innerWidth < 768 ? 5 : 35;
  }, []);

  // 実際のリソース数に基づく固定値での計算
  const loadingProgress = useMemo(
    () => Math.round(Math.min((loaded / ACTUAL_TOTAL) * 100, 100)),
    [loaded, ACTUAL_TOTAL]
  );

  const lenisRef = useLenis();

  // window.loadイベントを監視（フォント読み込み対策）
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleLoad = () => setIsWindowLoaded(true);

    // 既に読み込み済みの場合
    if (document.readyState === "complete") {
      setIsWindowLoaded(true);
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  // 素材ロードのたびに実行
  useGSAP(() => {
    if (!isPageLoading) return;

    document.body.style.overflow = "hidden";
    lenisRef.current?.lenis?.stop();

    // 3Dリソースとwindow.loadの両方が完了したら終了
    if (loaded >= ACTUAL_TOTAL && isWindowLoaded) {
      gsap.to(loadingBarRef.current, {
        scaleX: 1,
        duration: 0.2,
        onComplete: () => {
          if (loadingProgressRef.current) {
            loadingProgressRef.current.textContent = loadingProgress.toString();
          }
          gsap.to(loadingRef.current, {
            autoAlpha: 0,
            duration: 0.3,
          });
          gsap.delayedCall(0.3, () => setIsPageLoading(false));
        },
      });
    } else {
      gsap.to(loadingBarRef.current, {
        scaleX: loadingProgress / 100,
        duration: 0.2,
        ease: "none",
        onComplete: () => {
          if (loadingProgressRef.current) {
            loadingProgressRef.current.textContent = loadingProgress.toString();
          }
        },
      });
    }
  }, [loaded, loadingProgress, isWindowLoaded, isPageLoading]);

  // ローディング完了時のアニメーション
  useGSAP(() => {
    if (!isPageLoading && loadingRef.current) {
      document.body.style.overflow = "unset";
      lenisRef.current?.lenis?.start();
    }
  }, [isPageLoading]);

  return (
    <div
      ref={loadingRef}
      className="fixed inset-0 bg-background z-50 font-serif grid justify-items-center content-center gap-24 md:gap-8"
    >
      <p className="text-4xl text-center sp-wrapper">Creating Experiences...</p>
      <div className="w-11/12 max-w-3xs">
        <div className="bg-accent-dark h-2 rounded-full overflow-hidden">
          <div
            ref={loadingBarRef}
            className="bg-accent h-full origin-left scale-x-0"
          ></div>
        </div>
        <p className="font-serif text-base-en text-center mt-4">
          <span ref={loadingProgressRef}>0</span>%
        </p>
      </div>
    </div>
  );
}
