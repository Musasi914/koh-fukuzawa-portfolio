import { PerspectiveCamera, Wireframe } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import {
  BackSide,
  Vector3,
  BufferGeometry,
  Float32BufferAttribute,
  TubeGeometry,
} from "three";
import { useMemo, useCallback, useRef, useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import spline from "./constants/spline";
import { useStore } from "@/store/store";
gsap.registerPlugin(ScrollTrigger);

// パフォーマンス定数
const POINT_SIZE = 0.01;
const POINT_COUNT = 200;
const TUBE_SEGMENTS = 130;
const TUBE_RADIUS = 0.65;
const TUBE_RADIAL_SEGMENTS = 16;
const CAMERA_LOOK_AHEAD = 0.02;

export default function AboutScene({ isActive }: { isActive: boolean }) {
  // console.log("aboutScene");

  const fogRef = useRef(null!);

  const aboutProgress = useStore((state) => state.aboutProgress);
  const tubePath = useMemo(() => spline, []);
  const cameraRef = useRef(null!);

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
  }, [tubePath]);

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
    // const normals = tubeGeometry.getAttribute("normal");
    // const uvs = tubeGeometry.getAttribute("uv");

    // インデックス情報を取得
    const indices = tubeGeometry.getIndex();

    if (indices) {
      // インデックスに基づいて頂点データを展開
      const newPositions = new Float32Array(indices.count * 3);
      // const newNormals = new Float32Array(indices.count * 3);
      // const newUvs = new Float32Array(indices.count * 2);

      for (let i = 0; i < indices.count; i++) {
        const vertexIndex = indices.getX(i);

        // 位置
        newPositions[i * 3] = positions.getX(vertexIndex);
        newPositions[i * 3 + 1] = positions.getY(vertexIndex);
        newPositions[i * 3 + 2] = positions.getZ(vertexIndex);

        // // 法線
        // if (normals) {
        //   newNormals[i * 3] = normals.getX(vertexIndex);
        //   newNormals[i * 3 + 1] = normals.getY(vertexIndex);
        //   newNormals[i * 3 + 2] = normals.getZ(vertexIndex);
        // }

        // // UV座標
        // if (uvs) {
        //   newUvs[i * 2] = uvs.getX(vertexIndex);
        //   newUvs[i * 2 + 1] = uvs.getY(vertexIndex);
        // }
      }

      // 新しいジオメトリに属性を設定
      nonIndexedGeometry.setAttribute(
        "position",
        new Float32BufferAttribute(newPositions, 3)
      );
      // if (normals) {
      //   nonIndexedGeometry.setAttribute(
      //     "normal",
      //     new Float32BufferAttribute(newNormals, 3)
      //   );
      // }
      // if (uvs) {
      //   nonIndexedGeometry.setAttribute(
      //     "uv",
      //     new Float32BufferAttribute(newUvs, 2)
      //   );
      // }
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
      progress: number
    ) => {
      const position = tubePath.getPointAt(progress);
      const nextT = progress + CAMERA_LOOK_AHEAD;
      if (nextT > 1) return;
      const lookAt = tubePath.getPointAt(nextT);

      camera.position.copy(position);
      camera.lookAt(lookAt);
    },
    [tubePath]
  );

  // フレーム更新でprogressを更新,カメラ位置を更新
  useFrame(() => {
    if (!isActive) return;
    updateCamera(cameraRef.current, aboutProgress);
  });

  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        fov={75}
        near={0.1}
        far={10}
      />
      <color attach="background" args={["#1a0901"]} />
      <fog ref={fogRef} attach="fog" args={["#782d08", 0, 6]} />

      <mesh geometry={NonIndexedTubeGeometry}>
        {/* <tubeGeometry
          args={[tubePath, TUBE_SEGMENTS, TUBE_RADIUS, TUBE_RADIAL_SEGMENTS]}
        /> */}
        <meshBasicMaterial
          color="#1a0901"
          side={BackSide}
          // transparent
          // opacity={0.1}
        />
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
          size={POINT_SIZE}
          color="#efebe9"
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>
    </>
  );
}
