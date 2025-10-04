import { useStore } from "@/store/store";
import { SceneSwitchMaterial } from "@/features/canvas/SceneSwitchMaterial";
import { extend, useThree } from "@react-three/fiber";
import { memo, Suspense, useRef, useEffect } from "react";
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
  const { viewport, size } = useThree();

  const sceneProgress = useStore((state) => state.sceneProgress);
  const isMobile = useStore((state) => state.isMobile);
  const setIsMobile = useStore((state) => state.setIsMobile);
  const materialRef = useRef<ShaderMaterial>(null!);

  // 画面サイズの変更を検知してストアを更新
  useEffect(() => {
    const mobile = size.width <= 767;
    setIsMobile(mobile);
  }, [size.width, setIsMobile]);

  const heroFrames = sceneProgress < 1 ? Infinity : 0;
  const aboutFrames = sceneProgress > 0.2 && sceneProgress < 1.9 ? Infinity : 0;
  const skillsFrames = sceneProgress > 1.3 && sceneProgress < 3 ? Infinity : 0;
  const demosFrames =
    !isMobile && sceneProgress > 2 && sceneProgress < 3.5 ? Infinity : 0;
  const contactFrames = sceneProgress > 3.1 && sceneProgress < 5 ? Infinity : 0;

  // 各シーンの読み込みタイミング（整数値で切り替わる想定）
  // Skills(10個のGLB+11個のテクスチャ)とDemos(7つの動画)が特に重い
  const shouldLoadAbout = true;
  const shouldLoadSkills = isMobile ? sceneProgress >= 1 : true;
  const shouldLoadDemos = sceneProgress >= 2; // Skillsの後
  const shouldLoadContact = sceneProgress >= 3; // Demosの後

  return (
    <mesh>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <SwitchMaterial ref={materialRef} uProgress={sceneProgress}>
        <RenderTexture attach="uTex0" frames={heroFrames} stencilBuffer={false}>
          <Suspense fallback={<color attach="background" args={["#1e0c04"]} />}>
            <MemorizedHeroScene isActive={heroFrames > 0} />
          </Suspense>
        </RenderTexture>
        <RenderTexture
          attach="uTex1"
          frames={aboutFrames}
          stencilBuffer={false}
        >
          <Suspense fallback={<color attach="background" args={["#1e0c04"]} />}>
            {shouldLoadAbout ? (
              <MemorizedAboutScene isActive={aboutFrames > 0} />
            ) : (
              <color attach="background" args={["#1e0c04"]} />
            )}
          </Suspense>
        </RenderTexture>
        <RenderTexture attach="uTex2" frames={skillsFrames}>
          <Suspense fallback={<color attach="background" args={["#1e0c04"]} />}>
            {shouldLoadSkills ? (
              <MemorizedSkillsScene isActive={skillsFrames > 0} />
            ) : (
              <color attach="background" args={["#1e0c04"]} />
            )}
          </Suspense>
        </RenderTexture>
        <RenderTexture
          attach="uTex3"
          frames={demosFrames}
          stencilBuffer={false}
        >
          <Suspense fallback={<color attach="background" args={["#1e0c04"]} />}>
            {shouldLoadDemos ? (
              <MemorizedDemosScene isActive={demosFrames > 0} />
            ) : (
              <color attach="background" args={["#1e0c04"]} />
            )}
          </Suspense>
        </RenderTexture>
        <RenderTexture
          attach="uTex4"
          frames={contactFrames}
          stencilBuffer={false}
        >
          <Suspense fallback={<color attach="background" args={["#1e0c04"]} />}>
            {shouldLoadContact && (
              <MemorizedContactScene isActive={contactFrames > 0} />
            )}
          </Suspense>
        </RenderTexture>
      </SwitchMaterial>
    </mesh>
  );
}
