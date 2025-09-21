import { useStore } from "@/store/store";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import {
  Environment,
  Instance,
  Instances,
  PerspectiveCamera,
  useTexture,
} from "@react-three/drei";
import { extend, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import {
  Vector3,
  PerspectiveCamera as THREEPerspectiveCamera,
  MeshBasicMaterial,
  AdditiveBlending,
} from "three";
import { gateMaterial } from "./material/gateMaterial";
import { BgModel } from "./model/BgModel";
const GateMaterial = extend(gateMaterial);
export default function ContactScene({ isActive }: { isActive: boolean }) {
  // console.log("contactScene");

  const contactProgress = useStore((state) => state.contactProgress);

  // 謎の円
  const { viewport } = useThree();
  const squareSize = useMemo(
    () => Math.min(viewport.width, viewport.height),
    [viewport]
  );

  // カメラ
  const cameraRef = useRef<THREEPerspectiveCamera>(null!);

  // 雲
  const fogTexture = useTexture("/contact/fog.png");
  const fogMaterial = useMemo(() => {
    return new MeshBasicMaterial({
      map: fogTexture,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      opacity: 0.2,
    });
  }, [fogTexture]);
  const fogData = useMemo(
    () =>
      Array.from({ length: 20 }, () => {
        const randomScale = Math.random() * 2 + 2;
        return {
          position: new Vector3(
            (Math.random() - 0.5) * 80,
            randomScale,
            Math.random() * 100 - 20
          ),
          scale: new Vector3(
            randomScale * 5 * Math.random() > 0.5 ? 1 : -1,
            randomScale,
            randomScale
          ),
        };
      }),
    []
  );

  useFrame(() => {
    if (!isActive) return;

    // camera
    cameraRef.current.position.y = contactProgress * 15 + 2;

    const cameraRotationProgress = calculateAnimationProgress(
      contactProgress,
      0.15,
      0.6
    );
    cameraRef.current.rotation.x =
      (-Math.PI / 2) * (1 - cameraRotationProgress * 0.9);
  });

  return (
    <>
      <fog attach="fog" args={["#fefeff", 1, 300]} />
      <Environment
        background={true}
        preset="sunset"
        backgroundBlurriness={0.4}
        backgroundRotation={[0, (Math.PI / 180) * 50, 0]}
      />
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={[0, 5, 100]}
        fov={35}
      />

      <group>
        {/* <OrbitControls /> */}
        {/* ground */}
        <mesh rotation-x={-Math.PI / 2} position={[0, 0, -15]}>
          <planeGeometry args={[400, 400]} />
          <meshBasicMaterial color="#303030" />
        </mesh>

        {/* gate */}
        <group position={[0, 0.03, 100]}>
          <mesh position={[0, 0.01, 0]} rotation-x={-Math.PI / 2}>
            <planeGeometry args={[squareSize / 2, squareSize / 2]} />
            <GateMaterial />
          </mesh>
        </group>
        {/* buildings */}
        <BgModel rotation-y={-Math.PI / 2} />
      </group>

      {/* fog */}
      <group>
        <Instances limit={20} range={20} material={fogMaterial}>
          <planeGeometry args={[30, 7]} />
          {fogData.map((props, i) => (
            <Instance key={i} {...props} />
          ))}
        </Instances>
        <mesh position={[0, 20, -100]} material={fogMaterial}>
          <planeGeometry args={[80, 8]} />
        </mesh>
        <mesh position={[20, 8, -50]} material={fogMaterial}>
          <planeGeometry args={[80, 5]} />
        </mesh>
        <mesh position={[-40, 10, -50]} material={fogMaterial}>
          <planeGeometry args={[40, 5]} />
        </mesh>
      </group>
    </>
  );
}
