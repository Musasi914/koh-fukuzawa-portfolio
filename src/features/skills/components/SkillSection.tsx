import React from "react";
import { SkillSectionData } from "../constants/skillSections";
import { SkillName } from "../constants/skills";
import { createRefCallback } from "@/utils/mapRefs";
import Image from "next/image";

type SkillSectionProps = {
  data: SkillSectionData;
  skillsIntroduceRef: React.RefObject<Map<number, HTMLElement> | null>;
  onNavigationClick: (index: number, next: boolean) => void;
  onPageNationHover: (skill: SkillName | null) => void;
};

export default function SkillSection({
  data,
  skillsIntroduceRef,
  onNavigationClick,
  onPageNationHover,
}: SkillSectionProps) {
  return (
    <section
      ref={createRefCallback(skillsIntroduceRef, data.id)}
      className="mask-feed-to-right col-start-1 row-start-1 visible md:invisible"
    >
      <div className="mask-left-to-right flex items-end md:items-stretch gap-x-16 md:gap-x-0 flex-wrap md:flex-nowrap md:flex-col h-full">
        <div className="md:hidden flex-1 max-w-[180px]">
          <Image
            src={data.image}
            alt=""
            width={180}
            height={data.imageHeight}
          />
        </div>
        <hgroup className="flex-1 md:flex-none">
          <h3 className="text-2xl font-bold md:text-center mt-4">
            {data.title}
          </h3>
          <p className="text-xs text-textgray md:text-center">
            {data.subtitle}
          </p>
        </hgroup>
        <p className="basis-full md:basis-auto flex flex-col gap-4 mt-12 md:my-4 leading-normal text-sub md:text-foreground">
          {data.description.map((text, index) => (
            <span key={index}>{text}</span>
          ))}
        </p>
        <div className="hidden md:flex justify-center py-4 px-[2px] mt-auto text-textgray text-xs">
          <button
            onMouseEnter={() => onPageNationHover(data.navigation.left.skill)}
            onMouseLeave={() => onPageNationHover(null)}
            onClick={() => onNavigationClick(data.navigation.left.index, false)}
            className="back flex-1 flex gap-2 items-center justify-center leading-none cursor-pointer hover:text-foreground transition-colors"
            aria-label={`${data.navigation.left.label}の紹介を見る`}
          >
            <span className="italic font-serif">&larr;</span>
            <span className="mr-4">{data.navigation.left.label}</span>
          </button>
          <span className="inline-block h-6 w-[0.5px] bg-textgray"></span>
          <button
            onMouseEnter={() => onPageNationHover(data.navigation.right.skill)}
            onMouseLeave={() => onPageNationHover(null)}
            onClick={() => onNavigationClick(data.navigation.right.index, true)}
            className="next flex-1 flex gap-2 items-center justify-center leading-none cursor-pointer hover:text-foreground transition-colors"
            aria-label={`${data.navigation.right.label}の紹介を見る`}
          >
            <span className="ml-4">{data.navigation.right.label}</span>
            <span className="italic font-serif">&rarr;</span>
          </button>
        </div>
      </div>
    </section>
  );
}
