import React, { useRef } from "react";
import { OrthographicCamera, useGLTF, useTexture } from "@react-three/drei";
import { GLTF } from "three-stdlib";
import {
  OrthographicCamera as THREEOrthographicCamera,
  Vector3,
  Mesh,
} from "three";
import { useStore } from "@/store/store";
import { useFrame, useThree } from "@react-three/fiber";
import { easing } from "maath";
import { calculateAnimationProgress } from "@/utils/manageProgress";

type GLTFResult = GLTF & {
  nodes: {
    ["e-Ground"]: Mesh;
    ["room-big"]: Mesh;
    table: Mesh;
    chair: Mesh;
    ["books-lying"]: Mesh;
    onTable: Mesh;
    animes: Mesh;
    ["books-css"]: Mesh;
    ["books-html"]: Mesh;
    ["books-ts"]: Mesh;
    ["books-react"]: Mesh;
    baseball: Mesh;
  };
};

const CAMERA_POSITION = [-10, 11, -10] as [number, number, number];
const CAMERA_ZOOM = 60;
const CAMERA_LOOK_AT = new Vector3(0, 3, 0);

export function HouseModel(
  props: React.JSX.IntrinsicElements["group"] & { isActive: boolean }
) {
  const cameraRef = useRef<THREEOrthographicCamera>(null!);
  const { size } = useThree();

  const { isActive } = props;
  const skillsProgress = useStore((state) => state.skillsProgress);

  const { nodes } = useGLTF(
    "/skills/model/myroom.glb"
  ) as unknown as GLTFResult;
  const [
    groundTexture,
    roomBigTexture,
    roomSmallTexture,
    booksLyingTexture,
    onTableTexture,
    animesTexture,
    booksCssTexture,
    booksHtmlTexture,
    booksTsTexture,
    booksReactTexture,
    baseballTexture,
  ] = useTexture([
    "/skills/texture/ground.webp",
    "/skills/texture/room-big.webp",
    "/skills/texture/room-small.webp",
    "/skills/texture/books-3d.webp",
    "/skills/texture/onTable.webp",
    "/skills/texture/animes.webp",
    "/skills/texture/books-css.webp",
    "/skills/texture/books-html.webp",
    "/skills/texture/books-ts.webp",
    "/skills/texture/books-react.webp",
    "/skills/texture/bat.webp",
  ]);

  groundTexture.flipY = false;
  roomBigTexture.flipY = false;
  roomSmallTexture.flipY = false;
  booksLyingTexture.flipY = false;
  onTableTexture.flipY = false;
  animesTexture.flipY = false;
  booksCssTexture.flipY = false;
  booksHtmlTexture.flipY = false;
  booksTsTexture.flipY = false;
  booksReactTexture.flipY = false;
  baseballTexture.flipY = false;

  // alpha
  const alphaMap = useTexture("/skills/alpha.webp");

  // 状態
  const focusingSkill = useStore((state) => state.focusingSkill);
  const hoveringSkill = useStore((state) => state.hoveringSkill);

  const htmlModelRef = useRef<Mesh>(null!);
  const cssModelRef = useRef<Mesh>(null!);
  const tsModelRef = useRef<Mesh>(null!);
  const reactModelRef = useRef<Mesh>(null!);
  const lyingModelRef = useRef<Mesh>(null!);
  const houseModelRef = useRef<Mesh>(null!);
  const animesModelRef = useRef<Mesh>(null!);
  const baseballBatModelRef = useRef<Mesh>(null!);
  const onTableModelRef = useRef<Mesh>(null!);

  const currentCameraLookAt = useRef<Vector3>(CAMERA_LOOK_AT.clone());

  useFrame((state, delta) => {
    if (!isActive) return;

    // hoverEffect
    easing.damp3(
      htmlModelRef.current.scale,
      hoveringSkill === "html" ? [1.1, 1.1, 1.03] : [1, 1, 1],
      0.1,
      delta
    );
    easing.damp3(
      cssModelRef.current.scale,
      hoveringSkill === "css" ? [1.1, 1.1, 1.1] : [1, 1, 1],
      0.1,
      delta
    );
    easing.damp3(
      tsModelRef.current.scale,
      hoveringSkill === "ts" ? [1.1, 1.1, 1.03] : [1, 1, 1],
      0.1,
      delta
    );
    easing.damp3(
      reactModelRef.current.scale,
      hoveringSkill === "react" ? [1.07, 1.1, 1.02] : [1, 1, 1],
      0.1,
      delta
    );
    easing.damp3(
      lyingModelRef.current.scale,
      hoveringSkill === "webgl" ? [1.1, 1.1, 1.1] : [1, 1, 1],
      0.1,
      delta
    );
    easing.damp3(
      animesModelRef.current.scale,
      hoveringSkill === "hobby" ? [1.1, 1.1, 1.1] : [1, 1, 1],
      0.1,
      delta
    );
    easing.damp3(
      baseballBatModelRef.current.scale,
      hoveringSkill === "baseballBat" ? [1.1, 1.1, 1.1] : [1, 1, 1],
      0.1,
      delta
    );
    easing.damp3(
      onTableModelRef.current.scale,
      hoveringSkill === "table" ? [1.01, 1.03, 1.01] : [1, 1, 1],
      0.1,
      delta
    );
    easing.damp3(
      houseModelRef.current.scale,
      hoveringSkill === "house" && focusingSkill === null
        ? [1.05, 1.05, 1.05]
        : [1, 1, 1],
      0.1,
      delta
    );

    // camera zoom
    const cameraZoomProgress = calculateAnimationProgress(
      skillsProgress,
      0,
      0.51
    );

    if (skillsProgress <= 0.51 || skillsProgress > 0.9) {
      easing.damp(
        cameraRef.current,
        "zoom",
        CAMERA_ZOOM * cameraZoomProgress + (1 - cameraZoomProgress) * 5,
        0.2,
        delta
      );
    } else if (skillsProgress <= 0.9) {
      easing.damp(
        cameraRef.current,
        "zoom",
        focusingSkill === null
          ? CAMERA_ZOOM
          : focusingSkill === "html" ||
            focusingSkill === "css" ||
            focusingSkill === "ts" ||
            focusingSkill === "react"
          ? CAMERA_ZOOM * 3.5
          : focusingSkill === "webgl"
          ? CAMERA_ZOOM * 3
          : focusingSkill === "house"
          ? CAMERA_ZOOM * 0.6
          : focusingSkill === "hobby"
          ? CAMERA_ZOOM * 3
          : focusingSkill === "baseballBat"
          ? CAMERA_ZOOM * 3.5
          : focusingSkill === "table"
          ? CAMERA_ZOOM * 2.3
          : CAMERA_ZOOM,
        0.4,
        delta
      );
    }

    // focusingSkill
    // camera position
    if (skillsProgress <= 0.82) {
      easing.damp3(
        cameraRef.current.position,
        focusingSkill === null
          ? [
              CAMERA_POSITION[0] - state.pointer.x,
              CAMERA_POSITION[1] + state.pointer.y / 2,
              CAMERA_POSITION[2],
            ]
          : focusingSkill === "html" || focusingSkill === "css"
          ? [
              CAMERA_POSITION[0] - 15,
              CAMERA_POSITION[1] + 4 + state.pointer.y / 2,
              CAMERA_POSITION[2] + 7 + state.pointer.x / 2,
            ]
          : focusingSkill === "ts" || focusingSkill === "react"
          ? [
              CAMERA_POSITION[0] - 12,
              CAMERA_POSITION[1] + 3 + state.pointer.y / 2,
              CAMERA_POSITION[2] + 7 + state.pointer.x / 2,
            ]
          : focusingSkill === "webgl"
          ? [
              CAMERA_POSITION[0] - 2,
              CAMERA_POSITION[1] + state.pointer.y / 2,
              CAMERA_POSITION[2] + state.pointer.x / 2,
            ]
          : focusingSkill === "house"
          ? [
              CAMERA_POSITION[0] - state.pointer.x,
              CAMERA_POSITION[1] + state.pointer.y / 3,
              CAMERA_POSITION[2],
            ]
          : focusingSkill === "hobby"
          ? [
              CAMERA_POSITION[0] - 15,
              CAMERA_POSITION[1] + 5,
              CAMERA_POSITION[2] + 7,
            ]
          : focusingSkill === "baseballBat"
          ? [
              CAMERA_POSITION[0] - 15,
              CAMERA_POSITION[1] + 6,
              CAMERA_POSITION[2] + 7,
            ]
          : focusingSkill === "table"
          ? [
              CAMERA_POSITION[0] - 7,
              CAMERA_POSITION[1] + 6 + state.pointer.y / 2,
              CAMERA_POSITION[2] + 4 + state.pointer.x / 2,
            ]
          : CAMERA_POSITION,
        0.4,
        delta
      );
    } else {
      easing.damp3(
        cameraRef.current.position,
        [
          CAMERA_POSITION[0] - state.pointer.x - (skillsProgress - 0.82) * 100,
          CAMERA_POSITION[1] + state.pointer.y / 2,
          CAMERA_POSITION[2],
        ],
        0.4,
        delta
      );
    }

    // camera look at
    if (skillsProgress <= 0.82) {
      easing.damp3(
        currentCameraLookAt.current,
        focusingSkill === null
          ? CAMERA_LOOK_AT
          : focusingSkill === "html"
          ? htmlModelRef.current.position
          : focusingSkill === "css"
          ? cssModelRef.current.position
          : focusingSkill === "ts"
          ? tsModelRef.current.position
          : focusingSkill === "react"
          ? reactModelRef.current.position
          : focusingSkill === "webgl"
          ? lyingModelRef.current.position
          : focusingSkill === "house"
          ? CAMERA_LOOK_AT
          : focusingSkill === "hobby"
          ? animesModelRef.current.position
          : focusingSkill === "baseballBat"
          ? baseballBatModelRef.current.position
          : focusingSkill === "table"
          ? onTableModelRef.current.position
          : CAMERA_LOOK_AT,
        0.4,
        delta
      );
    } else if (skillsProgress >= 0.99) {
      currentCameraLookAt.current = new Vector3(
        CAMERA_LOOK_AT.x - skillsProgress * 50,
        CAMERA_LOOK_AT.y,
        CAMERA_LOOK_AT.z
      );
    } else {
      easing.damp3(
        currentCameraLookAt.current,
        [
          CAMERA_LOOK_AT.x - (skillsProgress - 0.82) * 400,
          CAMERA_LOOK_AT.y,
          CAMERA_LOOK_AT.z,
        ],
        0.4,
        delta
      );
    }
    cameraRef.current.lookAt(currentCameraLookAt.current);

    cameraRef.current.updateProjectionMatrix();
  });

  return (
    <>
      <OrthographicCamera
        ref={cameraRef}
        makeDefault
        zoom={0}
        left={-size.width / 2}
        right={size.width / 2}
        top={size.height / 2.1}
        bottom={-size.height / 2.1}
        near={1}
        far={100}
        position={CAMERA_POSITION}
      />
      <group {...props} dispose={null}>
        <mesh geometry={nodes["e-Ground"].geometry} position={[0, -0.207, 0]}>
          <meshBasicMaterial
            map={groundTexture}
            alphaMap={alphaMap}
            transparent
          />
        </mesh>
        <group ref={houseModelRef}>
          <mesh geometry={nodes["room-big"].geometry}>
            <meshBasicMaterial map={roomBigTexture} />
          </mesh>
          <mesh
            geometry={nodes.table.geometry}
            position={[3.584, 1.994, -0.001]}
          >
            <meshBasicMaterial map={roomSmallTexture} />
          </mesh>
          <mesh
            geometry={nodes.chair.geometry}
            position={[-1.094, 0.649, 2.157]}
            rotation={[Math.PI, -0.646, Math.PI]}
          >
            <meshBasicMaterial map={roomSmallTexture} />
          </mesh>

          {/* books 3d */}
          <mesh
            ref={lyingModelRef}
            geometry={nodes["books-lying"].geometry}
            position={[-0.577, 0.151, -2.909]}
          >
            <meshBasicMaterial map={booksLyingTexture} />
          </mesh>

          {/* onTable */}
          <mesh
            ref={onTableModelRef}
            geometry={nodes.onTable.geometry}
            position={[-2.219, 1.761, 0.77]}
          >
            <meshBasicMaterial map={onTableTexture} />
          </mesh>

          {/* animes */}
          <mesh
            ref={animesModelRef}
            geometry={nodes.animes.geometry}
            position={[3.557, 3.572, 3.08]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <meshBasicMaterial map={animesTexture} />
          </mesh>

          {/* books css */}
          <mesh
            ref={cssModelRef}
            geometry={nodes["books-css"].geometry}
            position={[3.522, 2.621, 1.029]}
          >
            <meshBasicMaterial map={booksCssTexture} />
          </mesh>

          {/* books html */}
          <mesh
            ref={htmlModelRef}
            geometry={nodes["books-html"].geometry}
            position={[3.56, 2.643, 3.069]}
          >
            <meshBasicMaterial map={booksHtmlTexture} />
          </mesh>

          {/* books ts */}
          <mesh
            ref={tsModelRef}
            geometry={nodes["books-ts"].geometry}
            position={[3.505, 1.686, 1.033]}
          >
            <meshBasicMaterial map={booksTsTexture} />
          </mesh>

          {/* books react */}
          <mesh
            ref={reactModelRef}
            geometry={nodes["books-react"].geometry}
            position={[3.704, 1.631, 2.915]}
          >
            <meshBasicMaterial map={booksReactTexture} />
          </mesh>

          {/* baseball */}
          <mesh
            ref={baseballBatModelRef}
            geometry={nodes.baseball.geometry}
            position={[3.479, 3.59, 1.05]}
          >
            <meshBasicMaterial map={baseballTexture} />
          </mesh>
        </group>
      </group>
    </>
  );
}

useGLTF.preload("/skills/model/myroom.glb");
