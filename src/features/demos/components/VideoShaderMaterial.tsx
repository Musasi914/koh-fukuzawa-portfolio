import { shaderMaterial } from "@react-three/drei";
import { VideoTexture } from "three";

export const VideoShaderMaterial = shaderMaterial(
  {
    videoTexture: null as VideoTexture | null,
    scrollVelocity: 0.0,
  },
  // vertex shader
  /*glsl*/ `
    varying vec2 vUv;
    varying float vDisplacement;
    uniform float scrollVelocity;
    
    void main() {
      vec3 newPosition = position;

      // 中心から端に行くほどyを高く
      float distanceFromCenter = abs(modelMatrix * vec4(newPosition, 1.0)).x;

      float displacementY = 1.0 + pow(distanceFromCenter, 2.0) * 0.3;
      newPosition.y *= displacementY;

      // スクロールに合わせてxを動かす
      float scrollVelocityClamped = clamp(scrollVelocity / 5000.0, -0.8, 0.8);
      float displacementX = smoothstep(0.0, 1.0, length(position.y)) * scrollVelocityClamped;
      newPosition.x += displacementX;
      newPosition.y += sin(position.x * displacementX * 5.0) * 0.1;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);

      vUv = uv;
      vDisplacement = displacementX;
    }
  `,
  // fragment shader
  /*glsl*/ `
    uniform sampler2D videoTexture;
    varying vec2 vUv;
    varying float vDisplacement;
    void main() {
      vec2 offset = vec2(vDisplacement * 0.5, vDisplacement * 0.3);
      float r = texture2D(videoTexture, vUv + offset).r;
      float g = texture2D(videoTexture, vUv + offset * 0.5).g;
      float b = texture2D(videoTexture, vUv).b;
      gl_FragColor = vec4(r, g, b, 1.0);
    }
  `
);
