import { useVideoTexture } from "@react-three/drei";
import { extend, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { VideoShaderMaterial } from "./components/VideoShaderMaterial";
import {
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  ShaderMaterial,
  Vector3,
  PerspectiveCamera as THREEPerspectiveCamera,
} from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const VideoShaderMaterialComponent = extend(VideoShaderMaterial);
const BackgroundMaterial = extend(backgroundMaterial);

const CAMERA_POSITION = new Vector3(0, 0, 2.5);

const videoNum = 7;
const videoGap = 2;
const videoOffset = 20;
const sceneMargin = 3;
const groupRange = videoNum * videoGap + videoOffset + sceneMargin;
const videos = [
  "/demos/awaards.webm",
  "/demos/water.webm",
  "/demos/perl.webm",
  "/demos/leniscopy.webm",
  "/demos/morph.webm",
  "/demos/edu.webm",
  "/demos/axe.webm",
];
const POINT_COUNT = 100;
const POINT_SIZE = 0.04;

import { PerspectiveCamera } from "@react-three/drei";
import { useStore } from "@/store/store";
import { pointMaterial } from "./components/pointMaterial";
import { backgroundMaterial } from "./components/backgroundMaterial";
import { easing } from "maath";
const PointMaterial = extend(pointMaterial);

export default function DemosScene({ isActive }: { isActive: boolean }) {
  // console.log("demosScene");
  const { size } = useThree();

  const demosProgress = useStore((state) => state.demosProgress);
  const demosScrollVelocity = useStore((state) => state.demosScrollVelocity);
  const videoMaterials = useRef<ShaderMaterial[] | null>([]);
  const planeGroupRef = useRef<Group>(null!);
  const cameraRef = useRef<THREEPerspectiveCamera>(null!);

  const videoTexture0 = useVideoTexture(videos[0]);
  const videoTexture1 = useVideoTexture(videos[1]);
  const videoTexture2 = useVideoTexture(videos[2]);
  const videoTexture3 = useVideoTexture(videos[3]);
  const videoTexture4 = useVideoTexture(videos[4]);
  const videoTexture5 = useVideoTexture(videos[5]);
  const videoTexture6 = useVideoTexture(videos[6]);

  const videoTextures = useMemo(() => {
    return [
      videoTexture0,
      videoTexture1,
      videoTexture2,
      videoTexture3,
      videoTexture4,
      videoTexture5,
      videoTexture6,
    ];
  }, [
    videoTexture0,
    videoTexture1,
    videoTexture2,
    videoTexture3,
    videoTexture4,
    videoTexture5,
    videoTexture6,
  ]);

  // ポイント
  const pointMaterialRef = useRef<ShaderMaterial>(null!);
  const pointGeometry = useMemo(() => {
    const geometry = new BufferGeometry();
    const positions = new Float32Array(POINT_COUNT * 3);
    const aProgress = new Float32Array(POINT_COUNT);
    const aProgressSpeed = new Float32Array(POINT_COUNT);
    for (let i = 0; i < POINT_COUNT; i++) {
      positions[i * 3] = Math.random() * videoOffset + 3;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      positions[i * 3 + 2] = -Math.random() * 5 + CAMERA_POSITION.z;

      aProgress[i] = Math.random();
      aProgressSpeed[i] = Math.random() + 0.1;
    }
    geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    geometry.setAttribute(
      "aProgress",
      new Float32BufferAttribute(aProgress, 1)
    );
    geometry.setAttribute(
      "aProgressSpeed",
      new Float32BufferAttribute(aProgressSpeed, 1)
    );
    return geometry;
  }, [POINT_COUNT]);

  // 背景
  const { viewport } = useThree();
  const { height, width } = viewport.getCurrentViewport();

  useFrame((state, delta) => {
    if (!isActive || !videoMaterials.current) return;

    // camera
    easing.damp3(
      cameraRef.current.position,
      [
        CAMERA_POSITION.x + state.pointer.x / 20,
        CAMERA_POSITION.y + state.pointer.y / 40,
        CAMERA_POSITION.z,
      ],
      0.2,
      delta
    );
    cameraRef.current.lookAt(0, 0, -10);

    for (const material of videoMaterials.current) {
      material.uniforms.scrollVelocity.value = demosScrollVelocity;
    }

    // 動画Plane全体を移動
    planeGroupRef.current.position.x = -demosProgress * groupRange;

    // ポイント
    pointMaterialRef.current.uniforms.uTime.value =
      state.clock.getElapsedTime();
  });

  return (
    <>
      <color attach="background" args={["#1e0c04"]} />

      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={CAMERA_POSITION}
      />
      <group ref={planeGroupRef}>
        {videoTextures.map((videoTexture, index) => (
          <mesh key={index} position={[index * videoGap + videoOffset, 0, 0]}>
            <planeGeometry args={[1.8, 1, 10, 8]} />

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
        <points geometry={pointGeometry}>
          <PointMaterial
            ref={pointMaterialRef}
            uPointSize={POINT_SIZE}
            uHeightResolution={size.height}
            uXOffset={videoOffset}
          />
        </points>
      </group>
      <mesh position={[0, 0, -5]}>
        <planeGeometry args={[width, height]} />
        <BackgroundMaterial transparent uOpacity={demosProgress ** 3} />
      </mesh>
    </>
  );
}
