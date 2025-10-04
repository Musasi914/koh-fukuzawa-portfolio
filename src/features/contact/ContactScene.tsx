import { useStore } from "@/store/store";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import {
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
  ShaderMaterial,
  Mesh,
} from "three";
import { gateMaterial } from "./material/gateMaterial";
import { BgModel } from "./model/BgModel";
import { bgMaterial } from "./material/bgMaterial";
const GateMaterial = extend(gateMaterial);
const BgMaterial = extend(bgMaterial);

const FOG_COUNT = 15;

export default function ContactScene({ isActive }: { isActive: boolean }) {
  const contactProgress = useStore((state) => state.contactProgress);
  const isMobile = useStore((state) => state.isMobile);

  // 謎の円
  const { viewport } = useThree();
  const squareSize = useMemo(
    () => Math.min(viewport.width, viewport.height),
    [viewport]
  );

  // カメラ
  const cameraRef = useRef<THREEPerspectiveCamera>(null!);

  // カメラ 1980pxでfov32, 1280pxでfov35
  const cameraFov = useMemo(() => {
    return 32 + (viewport.width / 1980) * (35 - 32);
  }, [viewport]);

  // 雲
  const fogTexture = useTexture("/contact/fog.webp");
  const fogMaterial = useMemo(() => {
    return new MeshBasicMaterial({
      map: fogTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.2,
    });
  }, [fogTexture]);
  const fogData = useMemo(
    () =>
      Array.from({ length: FOG_COUNT }, () => {
        const randomScale = Math.random() * 2 + 2;
        return {
          position: new Vector3(
            (Math.random() - 0.5) * 80,
            randomScale + 3.5,
            Math.random() * 100 - 10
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
  const fogMaterialRefs = useRef<Mesh[]>([]);

  // 背景設定
  const bgWidth = useRef(300);
  if (cameraRef.current) {
    bgWidth.current = viewport.getCurrentViewport(
      cameraRef.current,
      [0, 0, -140]
    ).width;
  }
  const bgMaterialRef = useRef<ShaderMaterial>(null!);

  console.log(contactProgress);

  useFrame((state) => {
    if (!isActive) return;

    // camera
    cameraRef.current.position.y = contactProgress * 25 + 2;

    const cameraRotationProgress = calculateAnimationProgress(
      contactProgress,
      0.13,
      0.55
    );
    cameraRef.current.rotation.x =
      (-Math.PI / 2) * (1 - Math.max(cameraRotationProgress, 0.1) * 0.9);

    bgMaterialRef.current.uniforms.uIntensity.value = contactProgress;

    if (isMobile) return;
    if (contactProgress < 0.5 || contactProgress > 0.3) {
      fogMaterialRefs.current.forEach((el, index) => {
        let moveX = Math.sin(state.clock.getElapsedTime() * 0.5 + index) * 0.05;
        moveX *= 1 - (el.position.z + 10) / 100;
        el.position.x += moveX;
      });
    }
  });

  return (
    <>
      <fog attach="fog" args={["#f5f5ff", 1, 300]} />
      <color attach="background" args={["#fff7ef"]} />
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={[0, 5, 100]}
        fov={cameraFov}
      />

      {/* 背景 */}
      <mesh position={[0, 40, -140]}>
        <planeGeometry args={[bgWidth.current, 30]} />
        <BgMaterial transparent ref={bgMaterialRef} />
      </mesh>

      <group>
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
        <Instances limit={FOG_COUNT} range={FOG_COUNT} material={fogMaterial}>
          <planeGeometry args={[30, 5]} />
          {fogData.map((props, i) => (
            <Instance
              key={i}
              {...props}
              ref={(el: Mesh) => {
                fogMaterialRefs.current[i] = el;
              }}
            />
          ))}
        </Instances>
        <mesh position={[0, 13, -30]} material={fogMaterial}>
          <planeGeometry args={[300, 19]} />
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
