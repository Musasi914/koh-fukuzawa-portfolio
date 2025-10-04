import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject, useRef } from "react";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import { getMap } from "@/utils/mapRefs";
import { SKILLS_ANIMATION_CONSTANTS } from "../constants/skillsAnimationConstants";
import { PROGRESS_BAR_CONFIGS } from "@/features/progressBar/constants/progressBarConfigs";
import { SKILL_NAMES, SkillName } from "../constants/skills";

type UseSkillsScrollAnimationProps = {
  sceneNumber: number;
  setSkillsProgress: (progress: number) => void;
  setSceneProgress: (progress: number) => void;
  setFocusingSkill: (skill: SkillName | null) => void;
  startProgress: (progress: number) => void;
  updateProgressBar: (progress: number) => void;
  initializeTitleAnimation: () => void;
  updateTitleAnimation: (progress: number) => void;
  cleanupTitleAnimation: () => void;
  skillsRef: RefObject<HTMLDivElement | null>;
  spSkillsRef: RefObject<HTMLDivElement | null>;
  spSkillsThumbRef: RefObject<HTMLImageElement | null>;
  skillsListRef: RefObject<HTMLUListElement | null>;
  skillsListItemRef: RefObject<Map<number, HTMLButtonElement> | null>;
  skillsIntroduceWrapperRef: RefObject<HTMLDivElement | null>;
  skillsIntroduceRef: RefObject<Map<number, HTMLElement> | null>;
  skillsDescriptionRef: RefObject<HTMLDivElement | null>;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  currentSkill: RefObject<number | null>;
  isAnimating: RefObject<boolean>;
};

/**
 * Skillsセクションのスクロールアニメーションとインタラクションを管理するフック
 * デスクトップとモバイルで異なるアニメーションを適用
 */
export function useSkillsScrollAnimation({
  sceneNumber,
  setSkillsProgress,
  setSceneProgress,
  setFocusingSkill,
  startProgress,
  updateProgressBar,
  initializeTitleAnimation,
  updateTitleAnimation,
  cleanupTitleAnimation,
  skillsRef,
  spSkillsRef,
  spSkillsThumbRef,
  skillsListRef,
  skillsListItemRef,
  skillsIntroduceWrapperRef,
  skillsIntroduceRef,
  skillsDescriptionRef,
  closeButtonRef,
  currentSkill,
  isAnimating,
}: UseSkillsScrollAnimationProps) {
  const temp = useRef(0); // sceneProgressの前回値

  useGSAP((_, contextSafe) => {
    if (!contextSafe) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        small: "(max-width: 767px)",
        large: "(min-width: 768px)",
      },
      (ctx) => {
        const { small } = ctx.conditions as { small: boolean; large: boolean };

        if (!small) {
          // ----- 初期化（PC版） -----
          initializeTitleAnimation();

          // ----- イベントハンドラー -----
          // 説明文の表示/非表示切り替え
          const toggleDescription = contextSafe((isOpen: boolean) => {
            gsap.to(skillsDescriptionRef.current, {
              autoAlpha: isOpen ? 1 : 0,
            });
          });

          // 説明文を閉じる
          const onClickCloseButton = contextSafe(() => {
            toggleDescription(false);

            for (const el of getMap(skillsIntroduceRef).values()) {
              el.style.visibility = "hidden";
            }

            const currentElement = skillsIntroduceRef.current?.get(
              currentSkill.current!
            );
            if (currentElement) {
              gsap.set(currentElement.querySelector(".mask-left-to-right"), {
                "--progress": 0,
              });
              gsap.set(currentElement, {
                "--progress": 0,
              });
            }
            setFocusingSkill(null);
            currentSkill.current = null;
          });

          closeButtonRef.current?.addEventListener("click", onClickCloseButton);

          skillsRef.current?.addEventListener("keydown", (e) => {
            if (e.code === "Escape" && currentSkill.current !== null)
              onClickCloseButton();
          });

          // スキルリストのフォーカスイベント
          const onFocusSkillsList = contextSafe((number: number) => {
            skillsIntroduceWrapperRef.current?.scrollIntoView({
              block: "center",
            });
          });
          [];
          getMap(skillsListItemRef).forEach((el, index) => {
            el.addEventListener("focus", () => onFocusSkillsList(index));
          });

          // スキルリストのクリックイベント
          const onClickSkillsList = contextSafe((number: number) => {
            if (currentSkill.current === number || isAnimating.current) return;
            isAnimating.current = true;
            startProgress(number + 1);
            setFocusingSkill(SKILL_NAMES[number] || null);

            toggleDescription(true);

            // 現在表示されているテキストをフェードアウト
            if (currentSkill.current !== null) {
              const currentElement = skillsIntroduceRef.current?.get(
                currentSkill.current
              );
              if (currentElement) {
                gsap.to(currentElement, {
                  "--progress": 1,
                  onComplete: () => {
                    skillsIntroduceRef.current?.forEach((el, index) => {
                      if (index === number) return;
                      gsap.set(el, {
                        "--progress": 0,
                        autoAlpha: 0,
                      });
                    });
                  },
                });
              }
            }

            // 新しいテキストをフェードイン
            const targetElement = skillsIntroduceRef.current?.get(number);
            if (targetElement) {
              gsap.set(targetElement, {
                autoAlpha: 1,
              });

              gsap.to(targetElement.querySelector(".mask-left-to-right"), {
                "--progress": 1,
                onComplete: () => {
                  skillsIntroduceRef.current?.forEach((el, index) => {
                    if (index === number) return;
                    gsap.set(el.querySelector(".mask-left-to-right"), {
                      "--progress": 0,
                    });
                  });
                  currentSkill.current = number;
                  isAnimating.current = false;
                },
              });
            }
          });

          getMap(skillsListItemRef).forEach((el, index) => {
            el.addEventListener("click", () => onClickSkillsList(index));
          });

          // ----- スクロールトリガー（PC版） -----
          ScrollTrigger.create({
            trigger: skillsRef.current,
            start: "top bottom",
            end: "bottom top",
            fastScrollEnd: true,
            preventOverlaps: true,
            onUpdate: ({ progress }) => {
              setSkillsProgress(progress);
              updateProgressBar(progress);

              // クリック可能範囲外では説明文を自動で閉じる
              if (
                (progress < PROGRESS_BAR_CONFIGS.SKILLS.foregroundStart &&
                  currentSkill.current !== null) ||
                (progress > PROGRESS_BAR_CONFIGS.SKILLS.foregroundEnd &&
                  currentSkill.current !== null)
              ) {
                onClickCloseButton();
              }

              updateTitleAnimation(progress);

              // スキルリストのアニメーション
              const skillsListProgress = calculateAnimationProgress(
                progress,
                SKILLS_ANIMATION_CONSTANTS.LIST_START,
                SKILLS_ANIMATION_CONSTANTS.LIST_END
              );

              const coverProgress = calculateAnimationProgress(
                progress,
                SKILLS_ANIMATION_CONSTANTS.COVER_START,
                SKILLS_ANIMATION_CONSTANTS.COVER_END
              );
              gsap.set(skillsListRef.current, {
                "--progress": Math.min(coverProgress, skillsListProgress),
              });

              // シーン進行度更新（EffectComposerと連動）
              const skillsProgress = calculateAnimationProgress(
                progress,
                SKILLS_ANIMATION_CONSTANTS.SCENE_START,
                SKILLS_ANIMATION_CONSTANTS.SCENE_END
              );
              if (skillsProgress !== temp.current) {
                setSceneProgress(skillsProgress + sceneNumber);
              }
              temp.current = skillsProgress;
            },
          });

          // ----- クリーンアップ（PC版） -----
          return () => {
            getMap(skillsListItemRef).forEach((el, index) => {
              el.removeEventListener("focus", () => onFocusSkillsList(index));
            });

            getMap(skillsListItemRef).forEach((el, index) => {
              el.removeEventListener("click", () => onClickSkillsList(index));
            });

            closeButtonRef.current?.removeEventListener(
              "click",
              onClickCloseButton
            );

            cleanupTitleAnimation();
          };
        } else {
          // ----- スクロールトリガー（SP版） -----
          ScrollTrigger.create({
            trigger: spSkillsRef.current,
            start: "top bottom",
            end: "bottom top",
            fastScrollEnd: true,
            preventOverlaps: true,
            onUpdate: ({ progress }) => {
              setSkillsProgress(Math.max(Math.min(progress, 0.6), 0.2));

              gsap.set(spSkillsThumbRef.current, {
                scale: 1 + progress / 3,
              });

              if (progress >= 1) {
                setSceneProgress(sceneNumber);
                setSkillsProgress(0.3);
              } else {
                setSceneProgress(sceneNumber);
              }
            },
          });
        }
      }
    );
  }, []);
}
