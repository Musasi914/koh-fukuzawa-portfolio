import { useMemo, useRef } from "react";
import { extend, useFrame, useThree } from "@react-three/fiber";
import { Grid, PerspectiveCamera } from "@react-three/drei";
import {
  Group,
  Points,
  ShaderMaterial,
  PerspectiveCamera as THREEPerspectiveCamera,
  Vector3,
} from "three";
import { useStore } from "@/store/store";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import { gateMaterial } from "./material/gateMaterial";
import { pointMaterial } from "./material/pointMaterial";
import { createPointGeometry } from "./utils/createPointGeometry";
import {
  POINT_COUNT,
  CAMERA_ANIMATION,
  CAMERA_POSITION,
  ROTATION_SPEED,
  SCENE_COLORS,
  GRID_CONFIG,
} from "./constants/heroSceneConstants";

const GateMaterial = extend(gateMaterial);
const PointMaterial = extend(pointMaterial);

export default function HeroScene({ isActive }: { isActive: boolean }) {
  const { viewport, size } = useThree();
  const isMobile = useStore((state) => state.isMobile);
  const squareSize = useMemo(
    () => Math.min(viewport.width, viewport.height),
    [viewport]
  );
  const gateMaterialRef = useRef<ShaderMaterial>(null!);
  const pointsMaterialRef = useRef<Points>(null!);
  const pointMaterialRef = useRef<ShaderMaterial>(null!);
  const cameraRef = useRef<THREEPerspectiveCamera>(null!);
  const groupRef = useRef<Group>(null!);
  const heroProgress = useStore((state) => state.heroProgress);

  const pointGeometry = useMemo(
    () =>
      createPointGeometry(
        isMobile ? POINT_COUNT.MOBILE : POINT_COUNT.DESKTOP,
        squareSize
      ),
    [squareSize, isMobile]
  );

  useFrame((state, delta) => {
    if (!isActive) return;

    // ゲートの基本ユニフォーム
    const uTime = state.clock.getElapsedTime();
    gateMaterialRef.current.uniforms.uTime.value = uTime;

    // カメラの設定
    const cameraPositionZProgress = calculateAnimationProgress(
      heroProgress,
      CAMERA_ANIMATION.POSITION_Z_START,
      CAMERA_ANIMATION.POSITION_Z_END
    );
    const cameraPositionYProgress = calculateAnimationProgress(
      heroProgress,
      CAMERA_ANIMATION.POSITION_Y_START,
      CAMERA_ANIMATION.POSITION_Y_END
    );
    const position = new Vector3();
    position.z = (1 - cameraPositionZProgress) * CAMERA_POSITION.MAX_Z;
    position.y =
      (1 - cameraPositionYProgress) * CAMERA_POSITION.Y_RANGE +
      CAMERA_POSITION.Y_OFFSET;

    cameraRef.current.position.copy(position);

    // カメラの注視点
    cameraRef.current.lookAt(
      0,
      CAMERA_POSITION.INITIAL_Y - heroProgress * (CAMERA_POSITION.Y_RANGE * 2),
      0
    );

    // グループの回転
    groupRef.current.rotation.y += delta * ROTATION_SPEED.GROUP;

    // ゲートのノイズ減衰
    const noiseDecayProgress = calculateAnimationProgress(
      heroProgress,
      CAMERA_ANIMATION.NOISE_DECAY_START,
      CAMERA_ANIMATION.NOISE_DECAY_END
    );
    gateMaterialRef.current.uniforms.uNoiseDecay.value = noiseDecayProgress;

    // ポイントuTime
    pointMaterialRef.current.uniforms.uTime.value = uTime;

    // ポイント回転
    pointsMaterialRef.current.rotation.y += delta * ROTATION_SPEED.POINTS;
  });

  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={[0, CAMERA_POSITION.INITIAL_Y, CAMERA_POSITION.INITIAL_Z]}
      />
      <color attach="background" args={[SCENE_COLORS.BACKGROUND]} />
      <group ref={groupRef}>
        <mesh position={[0, 0.01, 0]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[squareSize, squareSize]} />
          <GateMaterial ref={gateMaterialRef} transparent />
        </mesh>
        <Grid
          args={GRID_CONFIG.ARGS}
          fadeDistance={GRID_CONFIG.FADE_DISTANCE}
          fadeFrom={GRID_CONFIG.FADE_FROM}
          cellSize={GRID_CONFIG.CELL_SIZE}
          cellThickness={GRID_CONFIG.CELL_THICKNESS}
          cellColor={SCENE_COLORS.GRID_CELL}
          sectionSize={GRID_CONFIG.SECTION_SIZE}
        />
      </group>
      <points ref={pointsMaterialRef} geometry={pointGeometry}>
        <PointMaterial
          ref={pointMaterialRef}
          uHeightResolution={size.height}
          transparent
        />
      </points>
    </>
  );
}
