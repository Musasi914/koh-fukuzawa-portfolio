"use client";

import { useStore } from "@/store/store";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

export default function Demos({ sceneNumber }: { sceneNumber: number }) {
  // base
  const demosRef = useRef<HTMLDivElement>(null!);
  const temp = useRef(0);
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const setDemosProgress = useStore((state) => state.setDemosProgress);
  const setDemosScrollVelocity = useStore(
    (state) => state.setDemosScrollVelocity
  );

  // title
  const demosTitleRef = useRef<HTMLHeadingElement>(null!);

  useGSAP(() => {
    // title 初期化
    const title = SplitText.create(demosTitleRef.current, {
      type: "chars",
    });
    gsap.set(title.chars, {
      yPercent: 100,
      skewX: -25,
      transformOrigin: "left bottom",
      opacity: 0,
    });

    ScrollTrigger.create({
      trigger: demosRef.current,
      start: "top bottom",
      end: "bottom top",
      fastScrollEnd: true,
      preventOverlaps: true,
      onUpdate: ({ progress, getVelocity }) => {
        setDemosScrollVelocity(getVelocity());
        setDemosProgress(progress);

        // title
        for (const [index, char] of title.chars.entries()) {
          const titleProgress = calculateAnimationProgress(
            progress,
            0.15 + index * 0.004,
            0.2 + index * 0.004
          );
          gsap.set(char, {
            yPercent: (1 - titleProgress) * 100,
            skewX: (1 - titleProgress) * -25,
            opacity: titleProgress,
          });
        }

        // フェードアウト
        const demosFadeOutProgress = calculateAnimationProgress(
          progress,
          0.75,
          0.8
        );
        gsap.set(demosRef.current, {
          opacity: 1 - demosFadeOutProgress,
        });

        // SceneProgressを更新
        const demosProgress = calculateAnimationProgress(progress, 0.85, 1);
        if (demosProgress !== temp.current) {
          setSceneProgress(demosProgress + sceneNumber);
        }
        temp.current = demosProgress;
      },
    });
  });
  return (
    <section ref={demosRef} className="h-[600vh] relative">
      <div className="sticky top-0 h-screen wrapper grid-wrapper">
        <hgroup className="col-span-full text-center row-start-2">
          <h2
            ref={demosTitleRef}
            className="text-8xl-en font-serif italic overflow-y-clip tracking-tight leading-none"
          >
            Demos
          </h2>
        </hgroup>
      </div>
    </section>
  );
}
