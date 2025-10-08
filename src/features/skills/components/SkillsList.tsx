import { RefObject } from "react";
import { createRefCallback } from "@/utils/mapRefs";
import { SKILL_LIST, SkillName } from "../constants/skills";

type SkillsListProps = {
  skillsListRef: RefObject<HTMLUListElement | null>;
  skillsListItemRef: RefObject<Map<number, HTMLButtonElement> | null>;
  focusingSkill: SkillName | null;
  setHoveringSkill: (skill: SkillName | null) => void;
};

/**
 * スキルリストコンポーネント（PC版のみ表示）
 */
export function SkillsList({
  skillsListRef,
  skillsListItemRef,
  focusingSkill,
  setHoveringSkill,
}: SkillsListProps) {
  return (
    <ul
      ref={skillsListRef}
      className="relative hidden md:block w-max self-end text-4xl pb-2 font-bold mask-left-to-right"
    >
      <li
        aria-label="下記のリストから選択"
        className={`flex items-center font-serif ${
          focusingSkill === null
            ? "font-serif text-accent italic font-medium"
            : ""
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          stroke="currentColor"
          aria-hidden="true"
          className={`animate-bounce translate-y-1/6 aspect-square w-8 max-w-[1.8rem] ${
            focusingSkill === null ? "" : "[animation-play-state:paused]"
          }`}
        >
          <path d="M15 11a1 1 0 0 0 1 1h2.939a1 1 0 0 1 .75 1.811l-6.835 6.836a1.207 1.207 0 0 1-1.707 0L4.31 13.81a1 1 0 0 1 .75-1.811H8a1 1 0 0 0 1-1V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1z" />
        </svg>
        <span aria-hidden="true">Click</span>
      </li>
      {SKILL_LIST.map((skillItem, index) => (
        <li key={index} className="px-[2px]">
          <button
            ref={createRefCallback(skillsListItemRef, index)}
            onMouseEnter={() => setHoveringSkill(skillItem.tag)}
            onMouseLeave={() => setHoveringSkill(null)}
            className={`cursor-pointer block text-left transition-colors relative group/skills-list-item ${
              focusingSkill === skillItem.tag
                ? "font-serif italic font-medium text-accent pointer-events-none"
                : ""
            }`}
            aria-label={`${skillItem.itemName}の紹介を見る`}
          >
            {skillItem.itemName}
            <span className="absolute bottom-0 left-0 bg-current w-full h-[2px] inline-block scale-x-0 group-hover/skills-list-item:scale-x-100 origin-right group-hover/skills-list-item:origin-left transition-transform duration-400"></span>
          </button>
        </li>
      ))}
    </ul>
  );
}
