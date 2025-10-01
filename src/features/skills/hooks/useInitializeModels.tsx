import { useParticleStore } from "@/store/store";
import { useGLTF } from "@react-three/drei";
import { useCallback, useEffect, useMemo, useRef } from "react";
import {
  BoxGeometry,
  BufferAttribute,
  ConeGeometry,
  ExtrudeGeometry,
  Mesh,
} from "three";
import { GLTF } from "three-stdlib";

useGLTF.preload("/skills/particles/html.glb");
useGLTF.preload("/skills/particles/css.glb");
useGLTF.preload("/skills/particles/ts.glb");
useGLTF.preload("/skills/particles/react-next.glb");
useGLTF.preload("/skills/particles/box.glb");
useGLTF.preload("/skills/particles/cone.glb");
useGLTF.preload("/skills/particles/heart.glb");
useGLTF.preload("/skills/particles/baseball.glb");
useGLTF.preload("/skills/particles/apple.glb");

export function useInitializeModels() {
  const gltf1 = useGLTF("/skills/particles/html.glb");
  const gltf2 = useGLTF("/skills/particles/css.glb");
  const gltf3 = useGLTF("/skills/particles/ts.glb");
  const gltf4 = useGLTF("/skills/particles/react-next.glb");
  const gltf5 = useGLTF("/skills/particles/box.glb");
  const gltf6 = useGLTF("/skills/particles/cone.glb");
  const gltf7 = useGLTF("/skills/particles/heart.glb");
  const gltf8 = useGLTF("/skills/particles/baseball.glb");
  const gltf9 = useGLTF("/skills/particles/apple.glb");

  const hasInitialized = useRef(false);

  // ソース配列をメモ化
  const sources = useMemo(
    () =>
      [gltf1, gltf2, gltf3, gltf4, gltf5, gltf6, gltf7, gltf8, gltf9] as Array<
        GLTF | BoxGeometry | ConeGeometry | ExtrudeGeometry
      >,
    [gltf1, gltf2, gltf3, gltf4, gltf5, gltf6, gltf7, gltf8, gltf9]
  );

  // モデル初期化処理をメモ化
  const initializeModels = useCallback(() => {
    if (hasInitialized.current) return;

    const allReady = sources.every(Boolean);
    if (!allReady) return;

    const positions = sources.map((m) => getPositionAttribute(m));
    const maxCount = Math.max(...positions.map((p) => p.count));
    const attributes = positions.map((p) => buildPaddedAttribute(p, maxCount));

    // バッチ更新で再レンダリングを最小化
    useParticleStore.setState({
      modelBufferAttributes: attributes,
      currentModelPosition: attributes[0],
      nextModelPosition: attributes[0],
    });

    hasInitialized.current = true;
  }, [sources]);

  useEffect(() => {
    initializeModels();
  }, [initializeModels]);
}

function getPositionAttribute(
  model: GLTF | BoxGeometry | ConeGeometry | ExtrudeGeometry
): BufferAttribute {
  if (
    model instanceof BoxGeometry ||
    model instanceof ExtrudeGeometry ||
    model instanceof ConeGeometry
  ) {
    return model.attributes.position as BufferAttribute;
  }
  const mesh = model.scene.children[0] as Mesh;
  return mesh.geometry.attributes.position as BufferAttribute;
}

function buildPaddedAttribute(
  position: BufferAttribute,
  maxCount: number
): BufferAttribute {
  const originalArray = position.array as Float32Array | ArrayLike<number>;
  const newArray = new Float32Array(maxCount * 3);
  for (let i = 0; i < maxCount; i++) {
    const i3 = i * 3;
    if (i3 < originalArray.length) {
      newArray[i3] = originalArray[i3] as number;
      newArray[i3 + 1] = originalArray[i3 + 1] as number;
      newArray[i3 + 2] = originalArray[i3 + 2] as number;
    } else {
      const randomIndex = Math.floor(Math.random() * position.count);
      newArray[i3] = originalArray[randomIndex * 3] as number;
      newArray[i3 + 1] = originalArray[randomIndex * 3 + 1] as number;
      newArray[i3 + 2] = originalArray[randomIndex * 3 + 2] as number;
    }
  }
  return new BufferAttribute(newArray, 3);
}
