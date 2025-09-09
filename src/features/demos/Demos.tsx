"use client";

import { useStore } from "@/store/store";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

export default function Demos({ sceneNumber }: { sceneNumber: number }) {
  console.log("demos");
  const demosRef = useRef<HTMLDivElement>(null!);
  const temp = useRef(0);
  const setSceneProgress = useStore((state) => state.setSceneProgress);
  const setDemosProgress = useStore((state) => state.setDemosProgress);
  const setDemosScrollVelocity = useStore(
    (state) => state.setDemosScrollVelocity
  );

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: demosRef.current,
      start: "top bottom",
      end: "bottom top",
      fastScrollEnd: true,
      preventOverlaps: true,
      onUpdate: ({ progress, getVelocity }) => {
        setDemosScrollVelocity(getVelocity());

        setDemosProgress(progress);

        // SceneProgressを更新
        const demosProgress = calculateAnimationProgress(progress, 0.9, 1);

        if (demosProgress !== temp.current) {
          setSceneProgress(demosProgress + sceneNumber);
        }

        temp.current = demosProgress;
      },
    });
  });
  return (
    <section ref={demosRef} className="h-[600vh] relative">
      <div className="sticky top-0 h-screen">
        <h2>Demos</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias
          voluptatum itaque modi debitis ipsa culpa odio, amet, error numquam
          libero quisquam nostrum ducimus tempore. Illo vero iure sunt eveniet
          velit.
        </p>
      </div>
    </section>
  );
}
