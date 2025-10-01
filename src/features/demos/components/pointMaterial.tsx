import { shaderMaterial } from "@react-three/drei";

export const pointMaterial = shaderMaterial(
  {
    uHeightResolution: 0,
    uTime: 0,
  },
  `
  uniform float uHeightResolution;
  uniform float uTime;

  attribute float aProgress;
  attribute float aProgressSpeed;
  void main() {
    float progress = mod(uTime * aProgressSpeed * 0.1 + aProgress, 1.0);
    vec3 newPosition = position;
    newPosition.x -= progress * 20.0 + 2.0;

    // サイズを変更
    float firstSize = smoothstep(0.0, 1.0, progress);
    float lastSize = 1.0 - smoothstep(0.9,1.0, progress);
    float sizeMultiplier = min(firstSize, lastSize);

    vec4 modelPosition = modelMatrix * vec4(newPosition, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;

    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = 0.04 * uHeightResolution * sizeMultiplier;
    gl_PointSize *= (1.0 / -viewPosition.z);
  }
  `,
  `
  void main() {
    gl_FragColor = vec4(1.0, 1.0, 1.0, 0.2);
  }
  `
);
