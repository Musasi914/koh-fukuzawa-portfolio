import { create } from "zustand";

type State = {
  // シーン切り替え用
  sceneProgress: number;
  setSceneProgress: (sceneProgress: number) => void;

  //　各シーン内のアニメーション用
  heroProgress: number;
  aboutProgress: number;
  skillsProgress: number;
  contactProgress: number;

  setHeroProgress: (heroProgress: number) => void;
  setAboutProgress: (aboutProgress: number) => void;
  setSkillsProgress: (skillsProgress: number) => void;
  setContactProgress: (contactProgress: number) => void;
};

export const useStore = create<State>()((set) => ({
  sceneProgress: 0,
  setSceneProgress: (sceneProgress: number) => set({ sceneProgress }),

  // 各シーン内のprogress
  heroProgress: 0,
  aboutProgress: 0,
  skillsProgress: 0,
  contactProgress: 0,

  setHeroProgress: (progress: number) => set({ heroProgress: progress }),
  setAboutProgress: (progress: number) => set({ aboutProgress: progress }),
  setSkillsProgress: (progress: number) => set({ skillsProgress: progress }),
  setContactProgress: (progress: number) => set({ contactProgress: progress }),
}));
