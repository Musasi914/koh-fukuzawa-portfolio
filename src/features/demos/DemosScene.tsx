import { useVideoTexture } from "@react-three/drei";
import { extend, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { VideoShaderMaterial } from "./components/VideoShaderMaterial";
import { Group, ShaderMaterial, SRGBColorSpace } from "three";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const VideoShaderMaterialComponent = extend(VideoShaderMaterial);

const videoNum = 8;
const videoGap = 2;
const groupRange = videoNum * videoGap;
const videos = [
  "/demos/awaards.webm",
  "/demos/water.webm",
  "/demos/parallax.webm",
  "/demos/perl.webm",
  "/demos/leniscopy.webm",
  "/demos/morph.webm",
  "/demos/edu.webm",
  "/demos/axe.webm",
];

import { PerspectiveCamera } from "@react-three/drei";
import { useStore } from "@/store/store";

export default function DemosScene({ isActive }: { isActive: boolean }) {
  console.log("demosScene");
  const demosProgress = useStore((state) => state.demosProgress);
  const demosScrollVelocity = useStore((state) => state.demosScrollVelocity);
  const videoMaterials = useRef<ShaderMaterial[] | null>([]);
  const planeGroupRef = useRef<Group>(null!);

  const videoTexture0 = useVideoTexture(videos[0]);
  const videoTexture1 = useVideoTexture(videos[1]);
  const videoTexture2 = useVideoTexture(videos[2]);
  const videoTexture3 = useVideoTexture(videos[3]);
  const videoTexture4 = useVideoTexture(videos[4]);
  const videoTexture5 = useVideoTexture(videos[5]);
  const videoTexture6 = useVideoTexture(videos[6]);
  const videoTexture7 = useVideoTexture(videos[7]);

  const videoTextures = useMemo(() => {
    return [
      videoTexture0,
      videoTexture1,
      videoTexture2,
      videoTexture3,
      videoTexture4,
      videoTexture5,
      videoTexture6,
      videoTexture7,
      videoTexture0,
      videoTexture1,
    ];
  }, [
    videoTexture0,
    videoTexture1,
    videoTexture2,
    videoTexture3,
    videoTexture4,
    videoTexture5,
    videoTexture6,
    videoTexture7,
  ]);
  useFrame(() => {
    if (!isActive || !videoMaterials.current) return;

    for (const material of videoMaterials.current) {
      material.uniforms.scrollVelocity.value = demosScrollVelocity;
    }

    planeGroupRef.current.position.x = -demosProgress * groupRange;
  });
  return (
    <>
      <color attach="background" args={["#000000"]} />
      <PerspectiveCamera makeDefault position={[0, 0, 2]} />
      <group ref={planeGroupRef}>
        {videoTextures.map((videoTexture, index) => (
          <mesh key={index} position={[index * videoGap - 1, 0, 0]}>
            <planeGeometry args={[1.8, 1, 7, 8]} />

            <VideoShaderMaterialComponent
              ref={(el) => {
                if (el && videoMaterials.current) {
                  videoMaterials.current[index] = el;
                }
              }}
              videoTexture={videoTexture}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}
