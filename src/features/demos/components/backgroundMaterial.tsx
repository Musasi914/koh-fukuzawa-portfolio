import { shaderMaterial } from "@react-three/drei";

export const backgroundMaterial = shaderMaterial(
  {
    uOpacity: 0.0,
  },
  `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
  `,
  `
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    vec4 color = mix(vec4(0.117, 0.047, 0.015, 1.0), vec4(0.2, 0.1, 0.1, 1.0), vUv.x);
    gl_FragColor = vec4(vec3(color), uOpacity);
  }
  `
);
