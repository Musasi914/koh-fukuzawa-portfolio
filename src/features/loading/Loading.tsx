"use client";

import { useLenis } from "@/lib/LenisProvider";
import { useStore } from "@/store/store";
import { useGSAP } from "@gsap/react";
import { useProgress } from "@react-three/drei";
import gsap from "gsap";
import { useEffect, useMemo, useRef } from "react";

const ACTUAL_TOTAL = 38; // 実際に読み込まれるリソース数

export default function Loading() {
  const isPageLoading = useStore((state) => state.isPageLoading);
  const setIsPageLoading = useStore((state) => state.setIsPageLoading);
  const loadingRef = useRef<HTMLDivElement>(null);
  const { loaded } = useProgress();

  // ローディングバー
  const loadingBarRef = useRef<HTMLDivElement>(null);
  const loadingProgressRef = useRef<HTMLSpanElement>(null);

  // 実際のリソース数に基づく固定値での計算
  const loadingProgress = useMemo(
    () => Math.round(Math.min((loaded / ACTUAL_TOTAL) * 100, 100)),
    [loaded]
  );

  const lenisRef = useLenis();

  // 素材ロードのたびに実行
  useGSAP(() => {
    if (loaded % 2 !== 0) return;
    // スクロール制御
    document.body.style.overflow = "hidden";
    lenisRef.current?.lenis?.stop();

    // ローディングバー
    gsap.to(loadingBarRef.current, {
      scaleX: loadingProgress / 100,
      duration: 0.2,
      ease: "none",
      onComplete: () => {
        loadingProgressRef.current &&
          (loadingProgressRef.current.textContent = loadingProgress.toString());
        if (loaded >= ACTUAL_TOTAL) {
          gsap.to(loadingRef.current, {
            opacity: 0,
            duration: 0.3,
          });
          gsap.delayedCall(0.3, () => setIsPageLoading(false));
        }
      },
    });
  }, [loaded]);

  // ローディング完了時のアニメーション
  useGSAP(() => {
    if (!isPageLoading && loadingRef.current) {
      document.body.style.overflow = "unset";
      loadingRef.current.style.display = "none";
      lenisRef.current?.lenis?.start();
      // loadingRef.current.remove();
    }
  }, [isPageLoading]);

  return (
    <div
      ref={loadingRef}
      className="fixed inset-0 bg-background z-50 font-serif grid justify-items-center content-center gap-8"
    >
      <p className="text-4xl text-center">Crafting Experiences...</p>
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
