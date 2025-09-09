import { useParticleStore } from "@/store/store";
import { useGLTF } from "@react-three/drei";
import { useEffect, useRef } from "react";
import {
  BoxGeometry,
  BufferAttribute,
  ConeGeometry,
  ExtrudeGeometry,
  Mesh,
  Shape,
} from "three";
import { GLTF } from "three-stdlib";

const x = -2.5;
const y = -5;
const box = new BoxGeometry(2, 2, 2, 25, 25, 25)
  .rotateY(Math.PI / 4)
  .rotateX(Math.PI / 8)
  .scale(1.2, 1.2, 1.2);
const cone = new ConeGeometry(2, 3, 100, 60, true).rotateX(Math.PI / 16);
const heart = new ExtrudeGeometry(
  new Shape()
    .moveTo(x + 2.5, y + 2.5)
    .bezierCurveTo(x + 2.5, y + 2.5, x + 2, y, x, y)
    .bezierCurveTo(x - 3, y, x - 3, y + 3.5, x - 3, y + 3.5)
    .bezierCurveTo(x - 3, y + 5.5, x - 1.5, y + 7.7, x + 2.5, y + 9.5)
    .bezierCurveTo(x + 6, y + 7.7, x + 8, y + 4.5, x + 8, y + 3.5)
    .bezierCurveTo(x + 8, y + 3.5, x + 8, y, x + 5, y)
    .bezierCurveTo(x + 3.5, y, x + 2.5, y + 2.5, x + 2.5, y + 2.5),
  {
    steps: 2,
    depth: 2,
    bevelEnabled: true,
    bevelThickness: 1,
    bevelSize: 1.5,
    bevelSegments: 2,
  }
)
  .rotateX(Math.PI)
  .scale(0.5, 0.5, 0.5);

export default function useInitializeModels() {
  const gltf1 = useGLTF("/skills/particles/html.glb");
  const gltf2 = useGLTF("/skills/particles/css.glb");
  const gltf3 = useGLTF("/skills/particles/ts.glb");
  const gltf4 = useGLTF("/skills/particles/react-next.glb");
  const gltf5 = box;
  const gltf6 = cone;
  const gltf7 = heart;
  const gltf8 = useGLTF("/skills/particles/baseball.glb");
  const gltf9 = useGLTF("/skills/particles/apple.glb");

  const hasInitialized = useRef(false);

  useEffect(() => {
    if (hasInitialized.current) return;

    const sources: Array<GLTF | BoxGeometry | ConeGeometry | ExtrudeGeometry> =
      [gltf1, gltf2, gltf3, gltf4, gltf5, gltf6, gltf7, gltf8, gltf9];
    const allReady = sources.every(Boolean);
    if (!allReady) return;

    try {
      const positions = sources.map((m) => getPositionAttribute(m));
      const maxCount = Math.max(...positions.map((p) => p.count));
      const attributes = positions.map((p) =>
        buildPaddedAttribute(p, maxCount)
      );

      // バッチ更新で再レンダリングを最小化
      useParticleStore.setState({
        modelBufferAttributes: attributes,
        currentModelPosition: attributes[0],
        nextModelPosition: attributes[0],
      });

      hasInitialized.current = true;
    } catch (error) {
      console.error("Error initializing models:", error);
    }
  }, [gltf1, gltf2, gltf3, gltf4, gltf5, gltf6, gltf7, gltf8, gltf9]);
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
