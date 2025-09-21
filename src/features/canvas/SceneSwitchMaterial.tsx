import { shaderMaterial } from "@react-three/drei";
import { Texture } from "three";

export const SceneSwitchMaterial = shaderMaterial(
  {
    uProgress: 0,
    uTex0: null as Texture | null,
    uTex1: null as Texture | null,
    uTex2: null as Texture | null,
    uTex3: null as Texture | null,
    uTex4: null as Texture | null,
  },
  `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,
  `
    uniform sampler2D uTex0;
    uniform sampler2D uTex1;
    uniform sampler2D uTex2;
    uniform sampler2D uTex3;
    uniform sampler2D uTex4;
    uniform float uProgress;
    varying vec2 vUv;

    void main() {
      vec4 tex0 = texture2D(uTex0, vUv);
      vec4 tex1 = texture2D(uTex1, vUv);
      vec4 tex2 = texture2D(uTex2, vUv);
      vec4 tex3 = texture2D(uTex3, vUv);
      vec4 tex4 = texture2D(uTex4, vUv);

      float progressInt = floor(uProgress);
      float progressFract = fract(uProgress);

      progressInt == 0.0
        ? gl_FragColor = mix(tex1, tex0, 1.0 - progressFract)
      : progressInt == 1.0
      ? gl_FragColor = mix(tex2, tex1, 1.0 - progressFract)
      : progressInt == 2.0
      ? gl_FragColor = mix(tex3, tex2, step(progressFract, 1.0 - vUv.x))
      : progressInt == 3.0
      ? gl_FragColor = mix(tex4, tex3, 1.0 - progressFract)
      : gl_FragColor = tex4;

      if(uProgress <= 2.0) {
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    }
  `
);
