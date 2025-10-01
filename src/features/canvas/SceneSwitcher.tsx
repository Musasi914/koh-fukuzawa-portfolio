import { useStore } from "@/store/store";
import { SceneSwitchMaterial } from "@/features/canvas/SceneSwitchMaterial";
import { extend, useThree } from "@react-three/fiber";
import { memo, useRef } from "react";
import { ShaderMaterial } from "three";
import { RenderTexture } from "@react-three/drei";
import HeroScene from "@/features/hero/HeroScene";
import AboutScene from "@/features/about/AboutScene";
import SkillsScene from "@/features/skills/SkillsScene";
import ContactScene from "@/features/contact/ContactScene";
import DemosScene from "@/features/demos/DemosScene";

const SwitchMaterial = extend(SceneSwitchMaterial);

const MemorizedHeroScene = memo(HeroScene);
const MemorizedAboutScene = memo(AboutScene);
const MemorizedSkillsScene = memo(SkillsScene);
const MemorizedDemosScene = memo(DemosScene);
const MemorizedContactScene = memo(ContactScene);

export default function SceneSwitcher() {
  const { viewport } = useThree();

  const sceneProgress = useStore((state) => state.sceneProgress);
  const materialRef = useRef<ShaderMaterial>(null!);

  const heroFrames = sceneProgress < 1 ? Infinity : 0;
  const aboutFrames = sceneProgress > 0.3 && sceneProgress < 1.9 ? Infinity : 0;
  const skillsFrames = sceneProgress > 1.3 && sceneProgress < 3 ? Infinity : 0;
  const demosFrames = sceneProgress > 2 && sceneProgress < 3.5 ? Infinity : 0;
  const contactFrames = sceneProgress > 3.1 && sceneProgress < 5 ? Infinity : 0;

  return (
    <mesh>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <SwitchMaterial ref={materialRef} uProgress={sceneProgress}>
        <RenderTexture attach="uTex0" frames={heroFrames} stencilBuffer={false}>
          <MemorizedHeroScene isActive={heroFrames > 0} />
        </RenderTexture>
        <RenderTexture
          attach="uTex1"
          frames={aboutFrames}
          stencilBuffer={false}
        >
          <MemorizedAboutScene isActive={aboutFrames > 0} />
        </RenderTexture>
        <RenderTexture attach="uTex2" frames={skillsFrames}>
          <MemorizedSkillsScene isActive={skillsFrames > 0} />
        </RenderTexture>
        <RenderTexture
          attach="uTex3"
          frames={demosFrames}
          stencilBuffer={false}
        >
          <MemorizedDemosScene isActive={demosFrames > 0} />
        </RenderTexture>
        <RenderTexture
          attach="uTex4"
          frames={contactFrames}
          stencilBuffer={false}
        >
          <MemorizedContactScene isActive={contactFrames > 0} />
        </RenderTexture>
      </SwitchMaterial>
    </mesh>
  );
}
