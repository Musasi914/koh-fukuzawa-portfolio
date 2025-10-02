import { useVideoTexture } from "@react-three/drei";
import { extend, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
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
  "/demos/awwwards.webm",
  "/demos/water.webm",
  "/demos/perl.webm",
  "/demos/leniscopy.webm",
  "/demos/morph.webm",
  "/demos/edu.webm",
  "/demos/axe.webm",
];
const POINT_COUNT = 100;

import { PerspectiveCamera } from "@react-three/drei";
import { useStore } from "@/store/store";
import { pointMaterial } from "./components/pointMaterial";
import { backgroundMaterial } from "./components/backgroundMaterial";
import { easing } from "maath";
const PointMaterial = extend(pointMaterial);

export default function DemosScene({ isActive }: { isActive: boolean }) {
  const { size } = useThree();

  const demosProgress = useStore((state) => state.demosProgress);
  const demosScrollVelocity = useStore((state) => state.demosScrollVelocity);
  const videoMaterials = useRef<ShaderMaterial[] | null>([]);
  const planeGroupRef = useRef<Group>(null!);
  const cameraRef = useRef<THREEPerspectiveCamera>(null!);

  // unsuspend: "canplay" でメタデータのみ先に読み込み、動画本体は後から（非同期）
  const videoTexture0 = useVideoTexture(videos[0], {
    start: false,
    unsuspend: "canplay",
  });
  const videoTexture1 = useVideoTexture(videos[1], {
    start: false,
    unsuspend: "canplay",
  });
  const videoTexture2 = useVideoTexture(videos[2], {
    start: false,
    unsuspend: "canplay",
  });
  const videoTexture3 = useVideoTexture(videos[3], {
    start: false,
    unsuspend: "canplay",
  });
  const videoTexture4 = useVideoTexture(videos[4], {
    start: false,
    unsuspend: "canplay",
  });
  const videoTexture5 = useVideoTexture(videos[5], {
    start: false,
    unsuspend: "canplay",
  });
  const videoTexture6 = useVideoTexture(videos[6], {
    start: false,
    unsuspend: "canplay",
  });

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
  }, []);

  // 背景
  const { viewport } = useThree();
  const { height, width } = viewport.getCurrentViewport();

  // スクロール位置に基づいて表示中の動画のみを再生
  useEffect(() => {
    if (!isActive) {
      // シーンが非アクティブの場合は全ての動画を停止
      videoTextures.forEach((texture) => {
        const video = texture.image as HTMLVideoElement;
        if (video && !video.paused) {
          video.pause();
        }
      });
      return;
    }

    // 現在表示されている動画のインデックスを計算
    const currentPosition = demosProgress * groupRange;
    const centerVideoIndex = Math.round(
      (currentPosition - videoOffset) / videoGap
    );

    // 表示範囲内の動画インデックス（前後1つずつ）
    const activeIndices = new Set([
      Math.max(0, centerVideoIndex - 1),
      centerVideoIndex,
      Math.min(videoNum - 1, centerVideoIndex + 1),
    ]);

    videoTextures.forEach((texture, index) => {
      const video = texture.image as HTMLVideoElement;
      if (!video) return;

      if (activeIndices.has(index)) {
        // 表示範囲内の動画は再生
        if (video.paused) {
          video.play().catch((err) => {
            console.warn(`Failed to play video ${index}:`, err);
          });
        }
      } else {
        // 表示範囲外の動画は停止（メモリ節約）
        if (!video.paused) {
          video.pause();
        }
      }
    });
  }, [demosProgress, videoTextures, isActive]);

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
            uHeightResolution={size.height}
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
