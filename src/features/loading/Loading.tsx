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

  // ローディングバー
  const loadingBarRef = useRef<HTMLDivElement>(null);

  // 実際のリソース数に基づく固定値での計算
  const actualTotal = 38; // 実際に読み込まれるリソース数
  const loadingProgress = Math.round(
    Math.min((loaded / actualTotal) * 100, 100)
  );

  // スクロール制御
  useEffect(() => {
    if (isPageLoading) {
      // ローディング中はスクロール禁止
      document.body.style.overflow = "hidden";
    }
  }, [isPageLoading]);

  useGSAP(() => {
    if (loaded >= actualTotal && isPageLoading) {
      gsap.set(loadingBarRef.current, {
        scaleX: 1,
        overwrite: "auto",
      });
      setIsPageLoading(false);
    }

    // ローディングバー
    gsap.to(loadingBarRef.current, {
      scaleX: loadingProgress / 100,
      duration: 0.2,
      ease: "none",
      overwrite: "auto",
    });
  }, [loaded]);

  // ローディング完了時のアニメーション
  useGSAP(() => {
    if (!isPageLoading) {
      gsap.to(loadingRef.current, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          if (loadingRef.current) {
            loadingRef.current.style.display = "none";
            // ローディング完了時にスクロール有効化
            document.body.style.overflow = "unset";
          }
        },
      });
    }
  }, [isPageLoading]);

  return (
    <div
      ref={loadingRef}
      className="fixed inset-0 bg-background z-50 grid justify-items-center content-center gap-8"
    >
      <div className="grid font-serif text-4xl text-center">
        <p className="col-span-full row-span-full mask-feed-to-right">
          <span className="block">Crafting experiences...</span>
        </p>
      </div>
      <div className="w-11/12 max-w-3xs">
        <div className="bg-accent-dark h-2 rounded-full">
          <div
            ref={loadingBarRef}
            className="bg-accent h-full origin-left scale-x-0 rounded-full"
          ></div>
        </div>
        <p className="font-serif text-base-en text-center mt-2">
          {loadingProgress}%
        </p>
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
