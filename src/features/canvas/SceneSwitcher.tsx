import { useStore } from "@/store/store";
import { SceneSwitchMaterial } from "@/features/canvas/SceneSwitchMaterial";
import { extend } from "@react-three/fiber";
import { memo, useRef } from "react";
import { ShaderMaterial } from "three";
import { RenderTexture } from "@react-three/drei";
import HeroScene from "@/features/hero/HeroScene";
import AboutScene from "@/features/about/AboutScene";
import SkillsScene from "@/features/skills/SkillsScene";
import ContactScene from "@/features/contact/ContactScene";

const SwitchMaterial = extend(SceneSwitchMaterial);

const MemoizedHeroScene = memo(HeroScene);
const MemoizedAboutScene = memo(AboutScene);
const MemoizedSkillsScene = memo(SkillsScene);
const MemoizedContactScene = memo(ContactScene);

export default function SceneSwitcher() {
  console.log("sceneSwitcher");

  const sceneProgress = useStore((state) => state.sceneProgress);
  const materialRef = useRef<ShaderMaterial>(null!);

  const heroFrames = sceneProgress < 1 ? Infinity : 0;
  const aboutFrames = sceneProgress > 0 && sceneProgress < 2 ? Infinity : 0;
  const skillsFrames = sceneProgress > 1 && sceneProgress < 3 ? Infinity : 0;
  const contactFrames = sceneProgress > 2 && sceneProgress < 4 ? Infinity : 0;

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <SwitchMaterial ref={materialRef} uProgress={sceneProgress}>
        <RenderTexture attach="uTex0" frames={heroFrames}>
          <MemoizedHeroScene isActive={heroFrames > 0} />
        </RenderTexture>
        <RenderTexture attach="uTex1" frames={aboutFrames}>
          <MemoizedAboutScene isActive={aboutFrames > 0} />
        </RenderTexture>
        <RenderTexture attach="uTex2" frames={skillsFrames}>
          <MemoizedSkillsScene isActive={skillsFrames > 0} />
        </RenderTexture>
        <RenderTexture attach="uTex3" frames={contactFrames}>
          <MemoizedContactScene isActive={contactFrames > 0} />
        </RenderTexture>
      </SwitchMaterial>
    </mesh>
  );
}
