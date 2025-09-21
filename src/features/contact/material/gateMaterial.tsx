import { shaderMaterial } from "@react-three/drei";

export const gateMaterial = shaderMaterial(
  {},
  `
  varying vec2 vUv;
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vUv = uv;
  }
  `,
  `
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    float distance = length(uv - 0.5);
    if(distance > 0.5) discard;
    float strength = step(0.45, distance);
    gl_FragColor = vec4(vec3(strength * 0.7), 1.0);
  }
  `
);
