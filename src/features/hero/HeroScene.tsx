import { useMemo, useRef } from "react";
import { extend, useFrame, useThree } from "@react-three/fiber";
import { Grid, PerspectiveCamera } from "@react-three/drei";
import gsap from "gsap";
import {
  BufferGeometry,
  Float32BufferAttribute,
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

const POINT_COUNT = 800;
const POINT_SIZE = 0.1;

const GateMaterial = extend(gateMaterial);
const PointMaterial = extend(pointMaterial);

export default function HeroScene({ isActive }: { isActive: boolean }) {
  const { viewport, size } = useThree();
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

  const pointGeometry = useMemo(() => {
    const geometry = new BufferGeometry();
    const positions = new Float32Array(POINT_COUNT * 3);
    const aProgress = new Float32Array(POINT_COUNT);
    const aOffset = new Float32Array(POINT_COUNT * 2);
    const aProgressSpeed = new Float32Array(POINT_COUNT);
    for (let i = 0; i < POINT_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 120;
      positions[i * 3 + 1] = 25;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 120;

      aProgress[i] = Math.random();

      aProgressSpeed[i] = Math.random() + 0.1;

      aOffset[i * 2] = ((Math.random() - 0.5) * squareSize) / 3;
      aOffset[i * 2 + 1] = ((Math.random() - 0.5) * squareSize) / 3;
    }
    geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    geometry.setAttribute(
      "aProgress",
      new Float32BufferAttribute(aProgress, 1)
    );
    geometry.setAttribute("aOffset", new Float32BufferAttribute(aOffset, 2));
    geometry.setAttribute(
      "aProgressSpeed",
      new Float32BufferAttribute(aProgressSpeed, 1)
    );
    return geometry;
  }, []);

  useFrame((state, delta) => {
    if (!isActive) return;

    // ゲートの基本ユニフォーム
    gateMaterialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();

    // カメラの設定
    const cameraPositionZProgress = calculateAnimationProgress(
      heroProgress,
      0,
      0.7
    );
    const cameraPositionYProgress = calculateAnimationProgress(
      heroProgress,
      0.7,
      1
    );
    const position = new Vector3();
    position.z = (1 - cameraPositionZProgress) * 60;
    position.y = (1 - cameraPositionYProgress) * 10 + 2;

    cameraRef.current.position.copy(position);

    // カメラの注視点
    cameraRef.current.lookAt(0, 2 - heroProgress * 6, 0);

    // グループの回転
    groupRef.current.rotation.y += delta * 0.2;

    // ゲートのノイズ減衰
    const noiseDecayProgress = gsap.utils.mapRange(0.1, 1, 0, 1, heroProgress);
    gateMaterialRef.current.uniforms.uNoiseDecay.value = noiseDecayProgress;

    // ポイントuTime
    pointMaterialRef.current.uniforms.uTime.value =
      state.clock.getElapsedTime();

    // ポイント回転
    pointsMaterialRef.current.rotation.y += delta * 0.05;
  });

  return (
    <>
      <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 10, 40]} />
      <color attach="background" args={["#230e05"]} />
      <group ref={groupRef}>
        <mesh position={[0, 0.01, 0]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[squareSize, squareSize]} />
          <GateMaterial ref={gateMaterialRef} transparent />
        </mesh>
        <Grid
          args={[20, 20]}
          fadeDistance={10}
          fadeFrom={0}
          cellSize={0.5}
          cellThickness={2.0}
          cellColor={"#5a5a5a"}
          sectionSize={0}
        />
      </group>
      <points ref={pointsMaterialRef} geometry={pointGeometry}>
        <PointMaterial
          ref={pointMaterialRef}
          uPointSize={POINT_SIZE}
          uHeightResolution={size.height}
          transparent
        />
      </points>
    </>
  );
}
