import React from "react";
import { SkillSectionData } from "../constants/skillSections";
import { SkillName } from "../constants/skills";
import { createRefCallback } from "@/utils/mapRefs";

interface SkillSectionProps {
  data: SkillSectionData;
  skillsIntroduceRef: React.RefObject<Map<number, HTMLElement> | null>;
  onNavigationClick: (index: number) => void;
  onPageNationHover: (skill: SkillName | null) => void;
}

export default function SkillSection({
  data,
  skillsIntroduceRef,
  onNavigationClick,
  onPageNationHover,
}: SkillSectionProps) {
  return (
    <section
      ref={createRefCallback(skillsIntroduceRef, data.id)}
      className="mask-feed-to-right -z-10 col-start-1 row-start-1"
    >
      <div className="mask-left-to-right flex flex-col h-full">
        <hgroup>
          <h3 className="text-2xl font-bold text-center mt-4">{data.title}</h3>
          <p className="text-xs text-textgray text-center">{data.subtitle}</p>
        </hgroup>
        <p className="flex flex-col gap-2 my-4">
          {data.description.map((text, index) => (
            <span key={index}>{text}</span>
          ))}
        </p>
        <div className="flex justify-center py-4 mt-auto text-textgray text-xs">
          <button
            onMouseEnter={() => onPageNationHover(data.navigation.left.skill)}
            onMouseLeave={() => onPageNationHover(null)}
            onClick={() => onNavigationClick(data.navigation.left.index)}
            className="flex-1 flex gap-2 items-center justify-center leading-none cursor-pointer hover:italic hover:foreground hover:font-serif transition-colors"
          >
            <span className="italic font-serif">&larr;</span>
            <span className="mr-4">{data.navigation.left.label}</span>
          </button>
          <span className="inline-block h-6 w-[0.5px] bg-textgray"></span>
          <button
            onMouseEnter={() => onPageNationHover(data.navigation.right.skill)}
            onMouseLeave={() => onPageNationHover(null)}
            onClick={() => onNavigationClick(data.navigation.right.index)}
            className="flex-1 flex gap-2 items-center justify-center leading-none cursor-pointer hover:italic hover:foreground hover:font-serif transition-colors"
          >
            <span className="ml-4">{data.navigation.right.label}</span>
            <span className="italic font-serif">&rarr;</span>
          </button>
        </div>
      </div>
    </section>
  );
}
