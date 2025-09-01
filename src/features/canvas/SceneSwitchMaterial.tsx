import { shaderMaterial } from "@react-three/drei";
import { Texture } from "three";

export const SceneSwitchMaterial = shaderMaterial(
  {
    uProgress: 0,
    uTex0: null as Texture | null,
    uTex1: null as Texture | null,
    uTex2: null as Texture | null,
    uTex3: null as Texture | null,
  },
  `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }`,
  `
    uniform sampler2D uTex0;
    uniform sampler2D uTex1;
    uniform sampler2D uTex2;
    uniform sampler2D uTex3;
    uniform float uProgress;
    varying vec2 vUv;

    void main() {
      vec4 tex0 = texture2D(uTex0, vUv);
      vec4 tex1 = texture2D(uTex1, vUv);
      vec4 tex2 = texture2D(uTex2, vUv);
      vec4 tex3 = texture2D(uTex3, vUv);

      float progressInt = floor(uProgress);
      float progressFract = fract(uProgress);

      progressInt == 0.0
        ? gl_FragColor = mix(tex1, tex0, 1.0 - progressFract)
      : progressInt == 1.0
      ? gl_FragColor = mix(tex2, tex1, step(progressFract, (vUv.y + (1.0 - vUv.x / 5.0)) * 0.5))
      : progressInt == 2.0
      ? gl_FragColor = mix(tex3, tex2, step(progressFract, (vUv.y + (1.0 - vUv.x / 5.0)) * 0.5))
      : gl_FragColor = tex3;

      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `
);
