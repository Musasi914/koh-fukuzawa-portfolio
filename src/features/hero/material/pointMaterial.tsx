import { shaderMaterial } from "@react-three/drei";

export const pointMaterial = shaderMaterial(
  {
    uPointSize: 0.1,
    uHeightResolution: 500.0,
    uTime: 0.0,
  },
  `
  uniform float uPointSize;
  uniform float uHeightResolution;
  uniform float uTime;

  attribute float aProgress;
  attribute vec2 aOffset;
  attribute float aProgressSpeed;

  void main() {
    float progress = mod(uTime * aProgressSpeed * 0.03 + aProgress, 1.0);
    vec3 newPosition = position;

    // 粒のprogressの最初と最後は小さくする
    float firstSize = smoothstep(0.0, 0.05, progress);
    float lastSize = 1.0 - smoothstep(0.8,1.0, progress);
    float sizeMultiplier = min(firstSize, lastSize);

    // 中央へ
    float firstY = smoothstep(0.0, 0.5, progress);
    float positionYStrength = min(smoothstep(0.0, 0.5, progress), 1.0 - smoothstep(0.6, 1.0, progress));
    newPosition.y -= (1.0 - positionYStrength) * 26.0;
    newPosition.x -= position.x * progress + aOffset.x;
    newPosition.z -= position.z * progress + aOffset.y;

    vec4 modelPosition = modelMatrix * vec4(newPosition, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;

    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = uPointSize * uHeightResolution * sizeMultiplier;
    gl_PointSize *= (1.0 / -viewPosition.z);
  }
  `,
  `
  void main() {
    gl_FragColor = vec4(1.0, 1.0, 1.0, 0.2);
  }
  `
);
