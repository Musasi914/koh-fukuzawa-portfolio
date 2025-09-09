import { extend, useThree } from "@react-three/fiber";
import { useMemo } from "react";
import { AdditiveBlending, BufferGeometry, Vector2 } from "three";
import { MorphMaterial } from "./MorphMaterial";
import useInitializeModels from "../hooks/useInitializeModels";
import { useParticleStore } from "@/store/store";
import { OrbitControls } from "@react-three/drei";
const ExtendMorphMaterial = extend(MorphMaterial);

export default function ParticleScene() {
  console.log("ParticleScene");
  useInitializeModels();

  const { currentModelPosition, nextModelPosition, modelBufferAttributes } =
    useParticleStore((state) => state);

  const modelGeometry = useMemo(() => {
    const geometry = new BufferGeometry();
    if (!currentModelPosition || !nextModelPosition) return geometry;
    geometry.setIndex(null);
    geometry.setAttribute("position", currentModelPosition);
    geometry.setAttribute("aNextPosition", nextModelPosition);
    return geometry;
  }, [currentModelPosition, nextModelPosition]);

  const { size } = useThree();

  const progress = useParticleStore((state) => state.progress);

  const resolutionVector = useMemo(
    () => new Vector2(size.width, size.height),
    [size.width, size.height]
  );

  // モデルが初期化されていない場合は何も表示しない
  if (
    modelBufferAttributes.length === 0 ||
    !currentModelPosition ||
    !nextModelPosition
  ) {
    return null;
  }

  return (
    <>
      <OrbitControls enableZoom={false} />
      <points geometry={modelGeometry}>
        <ExtendMorphMaterial
          uResolution={resolutionVector}
          uProgress={progress}
          // blending={AdditiveBlending}
          transparent={true}
          depthWrite={false}
        />
      </points>
    </>
  );
}
