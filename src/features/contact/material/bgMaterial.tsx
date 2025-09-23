import { shaderMaterial } from "@react-three/drei";

export const bgMaterial = shaderMaterial(
  {
    uIntensity: 0,
  },
  `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  `
    varying vec2 vUv;
    uniform float uIntensity;
    void main() {
      gl_FragColor = vec4(vUv, 1.0, 1.0 - uIntensity);
    }
  `
);
