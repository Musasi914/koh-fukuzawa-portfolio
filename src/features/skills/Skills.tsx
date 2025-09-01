"use client";

import { useStore } from "@/store/store";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

export default function Skills({ sceneNumber }: { sceneNumber: number }) {
  const skillsRef = useRef<HTMLDivElement>(null!);
  const temp = useRef(sceneNumber);
  const setSceneProgress = useStore((state) => state.setSceneProgress);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: skillsRef.current,
      start: "top top",
      end: "bottom bottom",
      fastScrollEnd: true,
      preventOverlaps: true,
      onUpdate: (self) => {
        const skillsProgress = gsap.utils.clamp(
          0,
          1,
          gsap.utils.mapRange(0.6, 1, 0, 1, self.progress)
        );

        if (skillsProgress !== temp.current) {
          setSceneProgress(skillsProgress + sceneNumber);
        }

        temp.current = skillsProgress;
      },
    });
  });
  return (
    <section ref={skillsRef} className="h-[300vh] relative">
      <h2 className="sticky top-0">Skills</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias
        voluptatum itaque modi debitis ipsa culpa odio, amet, error numquam
        libero quisquam nostrum ducimus tempore. Illo vero iure sunt eveniet
        velit.
      </p>
    </section>
  );
}
