import { useStore } from "@/store/store";
import { calculateFadeProgress } from "@/utils/manageProgress";
import {
  ChromaticAberration,
  DotScreen,
  EffectComposer,
  ToneMapping,
  Vignette,
} from "@react-three/postprocessing";
import { BlendFunction, ToneMappingMode } from "postprocessing";

export default function PostProcessing() {
  const skillsProgress = useStore((state) => state.skillsProgress);
  if (skillsProgress > 0.8) return null;
  const dotOpacityProgress = calculateFadeProgress(
    skillsProgress,
    0,
    0.4,
    0.9,
    1
  );
  return (
    <EffectComposer multisampling={0}>
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL} // blend mode
        offset={[0.005, 0.005]} // color offset
        radialModulation
        modulationOffset={0.4}
        opacity={1 - skillsProgress}
      />
      <DotScreen
        blendFunction={BlendFunction.LIGHTEN}
        opacity={0.05 * (1 - dotOpacityProgress)}
        scale={1}
      />
      <Vignette
        offset={0.5} // vignette offset
        darkness={0.6} // vignette darkness
        eskil={false} // Eskil's vignette technique
        blendFunction={BlendFunction.NORMAL}
      />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}
