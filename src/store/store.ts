import { BufferAttribute } from "three";
import { create } from "zustand";

type State = {
  // ページローディング用
  isPageLoading: boolean;
  setIsPageLoading: (isPageLoading: boolean) => void;

  // シーン切り替え用
  sceneProgress: number;
  setSceneProgress: (sceneProgress: number) => void;

  //　各シーン内のアニメーション用
  heroProgress: number;
  aboutProgress: number;
  skillsProgress: number;
  demosProgress: number;
  demosScrollVelocity: number;
  contactProgress: number;

  setHeroProgress: (heroProgress: number) => void;
  setAboutProgress: (aboutProgress: number) => void;
  setSkillsProgress: (skillsProgress: number) => void;
  setDemosProgress: (demosProgress: number) => void;
  setDemosScrollVelocity: (demosScrollVelocity: number) => void;
  setContactProgress: (contactProgress: number) => void;

  // skills
  hoveringSkill:
    | null
    | "html"
    | "css"
    | "ts"
    | "react"
    | "webgl"
    | "hobby"
    | "baseballBat"
    | "table"
    | "house";
  setHoveringSkill: (
    hoveringSkill:
      | null
      | "html"
      | "css"
      | "ts"
      | "react"
      | "webgl"
      | "hobby"
      | "baseballBat"
      | "table"
      | "house"
  ) => void;
  focusingSkill:
    | null
    | "html"
    | "css"
    | "ts"
    | "react"
    | "webgl"
    | "hobby"
    | "baseballBat"
    | "table"
    | "house";
  setFocusingSkill: (
    focusingSkill:
      | null
      | "html"
      | "css"
      | "ts"
      | "react"
      | "webgl"
      | "hobby"
      | "baseballBat"
      | "table"
      | "house"
  ) => void;
};

export const useStore = create<State>()((set) => ({
  // ページローディング用
  isPageLoading: true,
  setIsPageLoading: (isPageLoading: boolean) => set({ isPageLoading }),

  // シーン切り替え用
  sceneProgress: 0,
  setSceneProgress: (sceneProgress: number) => set({ sceneProgress }),

  // 各シーン内のprogress
  heroProgress: 0,
  aboutProgress: 0,
  skillsProgress: 0,
  demosProgress: 0,
  demosScrollVelocity: 0,
  contactProgress: 0,

  setHeroProgress: (progress: number) => set({ heroProgress: progress }),
  setAboutProgress: (progress: number) => set({ aboutProgress: progress }),
  setSkillsProgress: (progress: number) => set({ skillsProgress: progress }),
  setDemosProgress: (progress: number) => set({ demosProgress: progress }),
  setDemosScrollVelocity: (progress: number) =>
    set({ demosScrollVelocity: progress }),
  setContactProgress: (progress: number) => set({ contactProgress: progress }),

  // skills
  hoveringSkill: null,
  setHoveringSkill: (
    hoveringSkill:
      | null
      | "html"
      | "css"
      | "ts"
      | "react"
      | "webgl"
      | "hobby"
      | "baseballBat"
      | "table"
      | "house"
  ) => set({ hoveringSkill }),
  focusingSkill: null,
  setFocusingSkill: (
    focusingSkill:
      | null
      | "html"
      | "css"
      | "ts"
      | "react"
      | "webgl"
      | "house"
      | "hobby"
      | "baseballBat"
      | "table"
  ) => set({ focusingSkill }),
}));

// skillsのパーティクル用
interface ParticleStore {
  progress: number;
  currentModelPosition: BufferAttribute | null;
  nextModelPosition: BufferAttribute | null;
  modelBufferAttributes: BufferAttribute[];
  startProgress: (num: number) => void;
}

let progressInterval: NodeJS.Timeout | null = null;

export const useParticleStore = create<ParticleStore>()((set) => ({
  progress: 0,
  currentModelPosition: null,
  nextModelPosition: null,
  modelBufferAttributes: [],

  startProgress: (num: number) => {
    // progressを0にする
    set({ progress: 0 });

    // currentModelPositionを前回のnextModelPositionのモデルのpositionにする
    set((state) => ({
      currentModelPosition: state.nextModelPosition,
    }));

    // nextModelPositionをnum-1のモデルのpositionにする
    set((state) => {
      const position = state.modelBufferAttributes[num - 1];
      return { nextModelPosition: position };
    });

    // progressを進行
    progressInterval = setInterval(() => {
      set((state) => {
        const next = state.progress + 0.02;
        if (next >= 1) {
          clearInterval(progressInterval!);
          progressInterval = null;
          return { progress: 1 };
        }
        return { progress: next };
      });
    }, 16);
  },
}));
