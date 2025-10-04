import { PerspectiveCamera, useTexture, Wireframe } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import {
  BackSide,
  Vector3,
  BufferGeometry,
  Float32BufferAttribute,
  TubeGeometry,
  PerspectiveCamera as THREEPerspectiveCamera,
  Mesh,
} from "three";
import { useMemo, useCallback, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { spline as tubePath } from "./constants/spline";
import { useStore } from "@/store/store";
gsap.registerPlugin(ScrollTrigger);

// パフォーマンス定数
const POINT_COUNT_CONFIGS = {
  DESKTOP: 200,
  MOBILE: 100,
};
const TUBE_SEGMENTS = 130;
const TUBE_RADIUS = 0.65;
const TUBE_RADIAL_SEGMENTS = 16;
const CAMERA_LOOK_AHEAD = 0.02;

export default function AboutScene({ isActive }: { isActive: boolean }) {
  const aboutProgress = useStore((state) => state.aboutProgress);
  const cameraRef = useRef<THREEPerspectiveCamera>(null!);
  const isMobile = useStore((state) => state.isMobile);
  const POINT_COUNT = isMobile
    ? POINT_COUNT_CONFIGS.MOBILE
    : POINT_COUNT_CONFIGS.DESKTOP;

  // tube内にpoint散りばめ
  const pointPositions = useMemo(() => {
    return Array.from({ length: POINT_COUNT }, (_, index) => {
      const position = tubePath.getPointAt((index / POINT_COUNT) % 1);
      const offset = new Vector3(
        (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.5) * 0.8
      );
      return position.clone().add(offset);
    });
  }, []);

  const PointGeometry = useMemo(() => {
    const geometry = new BufferGeometry();
    const positions = new Float32Array(POINT_COUNT * 3);

    for (let i = 0; i < POINT_COUNT; i++) {
      const position = pointPositions[i];
      positions[i * 3] = position.x;
      positions[i * 3 + 1] = position.y;
      positions[i * 3 + 2] = position.z;
    }

    geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return geometry;
  }, [pointPositions]);

  // 完全に非インデックス化されたチューブジオメトリを作成
  const NonIndexedTubeGeometry = useMemo(() => {
    const tubeGeometry = new TubeGeometry(
      tubePath,
      TUBE_SEGMENTS,
      TUBE_RADIUS,
      TUBE_RADIAL_SEGMENTS,
      false // closed = false
    );

    // 完全に非インデックス化されたジオメトリを作成
    const nonIndexedGeometry = new BufferGeometry();

    // 位置、法線、UV座標を取得
    const positions = tubeGeometry.getAttribute("position");

    // インデックス情報を取得
    const indices = tubeGeometry.getIndex();

    if (indices) {
      // インデックスに基づいて頂点データを展開
      const newPositions = new Float32Array(indices.count * 3);

      for (let i = 0; i < indices.count; i++) {
        const vertexIndex = indices.getX(i);

        // 位置
        newPositions[i * 3] = positions.getX(vertexIndex);
        newPositions[i * 3 + 1] = positions.getY(vertexIndex);
        newPositions[i * 3 + 2] = positions.getZ(vertexIndex);
      }

      // 新しいジオメトリに属性を設定
      nonIndexedGeometry.setAttribute(
        "position",
        new Float32BufferAttribute(newPositions, 3)
      );
    } else {
      // インデックスがない場合はそのままコピー
      nonIndexedGeometry.copy(tubeGeometry);
    }

    // 元のジオメトリを破棄
    tubeGeometry.dispose();

    return nonIndexedGeometry;
  }, [tubePath]);

  // カメラの位置と向きを更新する関数を最適化
  const updateCamera = useCallback(
    (
      camera: { position: Vector3; lookAt: (target: Vector3) => void },
      progress: number,
      state: { pointer: { x: number; y: number } }
    ) => {
      const position = tubePath.getPointAt(progress);
      const nextT = progress + CAMERA_LOOK_AHEAD;
      if (nextT > 1) return;
      const lookAt = tubePath.getPointAt(nextT);

      if (!isMobile) {
        position.x += state.pointer.x / 80;
        position.y += state.pointer.y / 80;
      }

      camera.position.copy(position);
      camera.lookAt(lookAt);
    },
    [tubePath]
  );

  // 途中のプリミティブ達
  const sphereRef = useRef<Mesh>(null!);
  const boxRef = useRef<Mesh>(null!);
  const coneRef = useRef<Mesh>(null!);

  // スフィアの位置
  const spherePosition = useMemo(() => {
    return tubePath.getPointAt(0.39).clone().add(new Vector3(0, 0.5, 0));
  }, []);

  // ボックスの位置
  const matcapTexture = useTexture("/about/matcap.webp");
  const boxPosition = useMemo(() => {
    return tubePath.getPointAt(0.56).clone().add(new Vector3(0.4, -0.1, 0));
  }, []);

  // コーンの位置
  const conePosition = useMemo(() => {
    return tubePath.getPointAt(0.72).clone().add(new Vector3(0.38, -0.2, -0.6));
  }, []);

  // トーラスの位置
  const torusPosition = useMemo(() => {
    return tubePath.getPointAt(0.88).clone().add(new Vector3(0, 0, 0));
  }, []);

  useFrame((state, delta) => {
    if (!isActive) return;
    updateCamera(cameraRef.current, aboutProgress, state);

    if (isMobile) return;
    sphereRef.current.rotation.x += delta * 0.3;
    sphereRef.current.rotation.y += delta * 0.3;
    boxRef.current.rotation.x += delta * 0.3;
    boxRef.current.rotation.y += delta * 0.3;
    coneRef.current.rotation.y += delta * 0.3;
  });

  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        fov={75}
        near={0.1}
        far={12}
      />
      <color attach="background" args={["#1a0901"]} />
      <fog attach="fog" args={["#782d08", 0, 6]} />

      <mesh geometry={NonIndexedTubeGeometry}>
        <meshBasicMaterial color="#1a0901" side={BackSide} />
        <Wireframe
          simplify={true} // Remove some edges from wireframes
          thickness={0.03} // Thinkness of the lines
          colorBackfaces={false} // Whether to draw lines that are facing away from the camera
          backfaceStroke={"#555353"} // Color of the lines that are facing away from the camera
          side={BackSide}
        />
      </mesh>

      <points geometry={PointGeometry}>
        <pointsMaterial
          size={0.01}
          color="#efebe9"
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>

      {/* オブジェクトコーナー */}
      {/* sphere */}
      <mesh
        ref={sphereRef}
        position={spherePosition}
        rotation={[Math.PI / 4, 0, 0]}
      >
        <icosahedronGeometry args={[0.22]} />
        <meshMatcapMaterial matcap={matcapTexture} color={"#ff631a"} />
      </mesh>

      {/* box */}
      <mesh
        ref={boxRef}
        position={boxPosition}
        rotation={[Math.PI / 3, Math.PI / 4, 0]}
      >
        <boxGeometry args={[0.25, 0.25, 0.25]} />
        <meshMatcapMaterial matcap={matcapTexture} color={"#ff631a"} />
      </mesh>

      {/* cone */}
      <mesh
        ref={coneRef}
        position={conePosition}
        rotation={[0, 0, -Math.PI / 9]}
      >
        <coneGeometry args={[0.2, 0.6, 16]} />
        <meshMatcapMaterial matcap={matcapTexture} color={"#ff631a"} />
      </mesh>

      <mesh position={torusPosition} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.2, 0.05, 16, 32]} />
        <meshMatcapMaterial matcap={matcapTexture} color={"#ff631a"} />
      </mesh>
    </>
  );
}
