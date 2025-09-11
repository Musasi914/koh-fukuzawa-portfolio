import { shaderMaterial } from "@react-three/drei";
import { Vector2 } from "three";

export const MorphMaterial = shaderMaterial(
  {
    uResolution: new Vector2(),
    uProgress: 0,
  },
  // vertex shader
  /*glsl*/ `
    float hash(vec3 p) {
      p = fract(p * 0.3183099 + .1);
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
    }

    float valueNoise(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);

      f = f*f*(3.0-2.0*f); // smoothstep interpolation

      float n000 = hash(i + vec3(0,0,0));
      float n100 = hash(i + vec3(1,0,0));
      float n010 = hash(i + vec3(0,1,0));
      float n110 = hash(i + vec3(1,1,0));
      float n001 = hash(i + vec3(0,0,1));
      float n101 = hash(i + vec3(1,0,1));
      float n011 = hash(i + vec3(0,1,1));
      float n111 = hash(i + vec3(1,1,1));

      return mix(
        mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
        mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
        f.z
      );
    }

    attribute vec3 aNextPosition;
    uniform vec2 uResolution;
    uniform float uProgress;

    void main() {
      float noiseOrigin = valueNoise(position);
      float noiseNext = valueNoise(aNextPosition);
      float noise = mix(noiseOrigin, noiseNext, uProgress);

      float duration = 0.2;
      float delay = (1.0 - duration) * noise;
      float end = delay + duration;

      float progress = smoothstep(delay, end, uProgress);
      vec3 newPosition = mix(position, aNextPosition, progress);

      vec4 mvPosition = modelViewMatrix * vec4(newPosition, 1.0);
      gl_Position = projectionMatrix * mvPosition;
      gl_PointSize = 1.2 * uResolution.y;
      gl_PointSize *= 1.0 / -mvPosition.z;
    }
  `,
  // fragment shader
  /*glsl*/ `
    void main() {
      float strength = 0.01 / length(gl_PointCoord - 0.5) - 0.1;
      // float strength = length(gl_PointCoord - 0.5);
      // if(strength > 0.5) {
      //   discard;
      // }

      gl_FragColor.rgba = vec4(vec3(1.0), strength);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `
);
