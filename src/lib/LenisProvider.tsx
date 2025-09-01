"use client";

import gsap from "gsap";
import { ReactLenis } from "lenis/react";
import { useEffect, useRef } from "react";

export default function UseLenisProvider({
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
      {children}
    </ReactLenis>
  );
}
