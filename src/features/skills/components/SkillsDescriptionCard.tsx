import { RefObject, Suspense, memo } from "react";
import { Canvas } from "@react-three/fiber";
import ParticleScene from "./ParticleScene";
import SkillSection from "./SkillSection";
import { SKILL_SECTIONS } from "../constants/skillSections";
import { SkillName } from "../constants/skills";

const MemolizedParticleScene = memo(ParticleScene);

type SkillsDescriptionCardProps = {
  skillsDescriptionRef: RefObject<HTMLDivElement | null>;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  skillsIntroduceRef: RefObject<Map<number, HTMLElement> | null>;
  skillsListItemRef: RefObject<Map<number, HTMLButtonElement> | null>;
  isAnimating: RefObject<boolean>;
  setHoveringSkill: (skill: SkillName | null) => void;
};

/**
 * スキル説明カードコンポーネント
 * パーティクル、紹介文、閉じるボタンを含む
 */
export function SkillsDescriptionCard({
  skillsDescriptionRef,
  closeButtonRef,
  skillsIntroduceRef,
  skillsListItemRef,
  isAnimating,
  setHoveringSkill,
}: SkillsDescriptionCardProps) {
  return (
    <div className="sp-wrapper md:col-span-5 lg:col-span-4 md:col-start-8 lg:col-start-9 self-end">
      <div
        ref={skillsDescriptionRef}
        className="bg-background/70 relative md:border border-textgray md:p-8 md:pb-2 rounded-2xl visible md:invisible"
      >
        {/* パーティクル（PC版のみ） */}
        <div className="w-full overflow-hidden cursor-grab hidden md:block">
          <Canvas camera={{ fov: 60 }} dpr={1}>
            <Suspense>
              <MemolizedParticleScene />
            </Suspense>
          </Canvas>
        </div>

        {/* 紹介文 */}
        <div className="relative md:grid space-y-60 md:space-y-0">
          {SKILL_SECTIONS.map((sectionData) => (
            <SkillSection
              key={sectionData.id}
              data={sectionData}
              skillsIntroduceRef={skillsIntroduceRef}
              onNavigationClick={(index, next) => {
                if (isAnimating.current) return;
                skillsListItemRef.current?.get(index)?.click();

                const targetElement = skillsIntroduceRef.current
                  ?.get(index)
                  ?.querySelector(next ? ".next" : ".back");
                if (targetElement instanceof HTMLElement) {
                  targetElement.focus();
                }
              }}
              onPageNationHover={(skill: SkillName | null) =>
                setHoveringSkill(skill)
              }
            />
          ))}
        </div>

        {/* 閉じるボタン（PC版のみ） */}
        <div className="absolute top-4 right-4 z-10 hidden md:block">
          <button
            ref={closeButtonRef}
            className="grid w-full text-center p-4 cursor-pointer justify-end group/close"
            aria-label="紹介文を閉じる"
          >
            <span className="col-span-full row-span-full w-12 h-[1px] bg-textgray group-hover/close:bg-foreground transition-colors duration-300 rotate-15"></span>
            <span className="col-span-full row-span-full w-12 h-[1px] bg-textgray group-hover/close:bg-foreground transition-colors duration-300 -rotate-15"></span>
          </button>
        </div>
      </div>
    </div>
  );
}
