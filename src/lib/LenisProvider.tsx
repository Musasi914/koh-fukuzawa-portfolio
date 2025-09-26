"use client";

import gsap from "gsap";
import { LenisRef, ReactLenis } from "lenis/react";
import { createContext, useContext, useEffect, useRef } from "react";

// Lenisコンテキストを作成
const LenisContext = createContext<React.RefObject<LenisRef | null> | null>(
  null
);

export const useLenis = () => {
  const lenisRef = useContext(LenisContext);
  if (!lenisRef) {
    throw new Error("useLenis must be used within LenisProvider");
  }
  return lenisRef;
};

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef(null);
  useEffect(() => {
    function update(time: number) {
      // lenisRef.current の型が null | { lenis?: { raf: (t: number) => void } } であることを明示
      const lenisInstance = lenisRef.current as {
        lenis?: { raf: (t: number) => void };
      } | null;
      lenisInstance?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);

    return () => gsap.ticker.remove(update);
  }, []);

  return (
    <ReactLenis root options={{ autoRaf: false }} ref={lenisRef}>
      <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>
    </ReactLenis>
  );
}
