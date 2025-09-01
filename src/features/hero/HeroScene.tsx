import { useMemo, useRef } from "react";
import { extend, useFrame, useThree } from "@react-three/fiber";
import { Grid, PerspectiveCamera, shaderMaterial } from "@react-three/drei";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import {
  Color,
  Group,
  ShaderMaterial,
  PerspectiveCamera as THREEPerspectiveCamera,
} from "three";
import { useStore } from "@/store/store";

gsap.registerPlugin(ScrollTrigger);

const valueNoise = `
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    // 4点の乱数
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    // 補間
    vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }
`;

const vertex = /* glsl */ `
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
}
`;

const fragment = /* glsl */ `
varying vec2 vUv;

uniform float uTime;
uniform float uNoiseDecay;      // 0.0 → 1.0
uniform float uNoiseScale;    // ノイズのスケール
uniform float uAmp;           // 初期ノイズ振幅
uniform float uThickness;     // ストローク太さ（正規化座標）
uniform float uSmooth;        // アンチエイリアス幅
uniform float uRadius;        // 目標円の半径（-1..1空間で）
uniform vec3  uLineColor;     // 線色

${valueNoise}

// 距離関数ベースの円ストローク（ノイズで半径を揺らす）
void main(){
  // uv -> 中心(0)に寄せ、アスペクト補正
  vec2 p = vUv - 0.5;

  // 進捗に応じてノイズ振幅を減衰（0で最大、1で0）
  float amp = mix(uAmp, 0.0, smoothstep(0.0, 1.0, uNoiseDecay));

  // 少し“手描き感”が出るよう、uvをゆっくり回転
  float t = uTime * 0.2;
  float cs = cos(t*0.25), sn = sin(t*0.25);
  mat2 rot = mat2(cs, -sn, sn, cs);
  vec2 q = rot * p;

  // 半径にノイズを加える（有機的に揺れる輪郭）
  float n = valueNoise(q * uNoiseScale + vec2(0.0, uTime));
  float distortedRadius = uRadius + n * amp / 20.0;

  float distToCircle = abs(length(p) - distortedRadius);

  // ストローク（輪郭線）
  float edge = 1.0 - smoothstep(uThickness, uThickness + uSmooth, distToCircle);

  // 円の内側（ゲート内）は描かず、後ろのシーンを見せる
  // ゲートの境界も進捗で滑らかに整う: distortが抜けていくと円がきれいに。
  if(length(p) > distortedRadius){
    discard;
  }

  vec3 color = mix(vec3(0.0), uLineColor, edge);

  gl_FragColor = vec4(color,1.0);
}
`;

const gateMaterial = shaderMaterial(
  {
    uTime: 0,
    uNoiseDecay: 0,
    uNoiseScale: 30,
    uAmp: 6,
    uThickness: 0.01,
    uSmooth: 0.02,
    uRadius: 0.28,
    uLineColor: new Color("#e5e5e5"),
  },
  vertex,
  fragment
);

const GateMaterial = extend(gateMaterial);

export default function HeroScene({ isActive }: { isActive: boolean }) {
  const { viewport } = useThree();
  const squareSize = useMemo(
    () => Math.min(viewport.width, viewport.height) * 1.1,
    [viewport]
  );
  const gateMaterialRef = useRef<ShaderMaterial>(null!);
  const cameraRef = useRef<THREEPerspectiveCamera>(null!);
  const groupRef = useRef<Group>(null!);

  const heroProgress = useStore((state) => state.heroProgress);

  useFrame((state, delta) => {
    if (!isActive) return;

    // ゲートの基本ユニフォーム
    gateMaterialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();

    // カメラの設定
    const cameraPositionZProgress = Math.min(
      gsap.utils.mapRange(0, 0.7, 0, 1, heroProgress),
      1
    );
    const cameraPositionYProgress = Math.max(
      0,
      gsap.utils.mapRange(0.7, 1, 0, 1, heroProgress)
    );
    const position = cameraRef.current.position;
    if (position) {
      position.z = (1 - cameraPositionZProgress) * 40;
      position.y = (1 - cameraPositionYProgress) * 10 + 2;
    }

    cameraRef.current.lookAt(0, 3 - heroProgress * 10, 0);

    groupRef.current.rotation.y += delta * 0.2;

    // ゲートのノイズ減衰
    const noiseDecayProgress = gsap.utils.mapRange(0.1, 1, 0, 1, heroProgress);
    gateMaterialRef.current.uniforms.uNoiseDecay.value = noiseDecayProgress;
  });

  return (
    <>
      <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 10, 40]} />
      <color attach="background" args={["#1a0901"]} />
      <group ref={groupRef}>
        <mesh position={[0, 0, 0]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[squareSize, squareSize]} />
          <GateMaterial ref={gateMaterialRef} transparent />
        </mesh>
        <Grid
          position-y={-0.01}
          args={[20, 20]}
          fadeDistance={10}
          fadeFrom={0}
          cellSize={0.5}
          cellThickness={2.0}
          cellColor={"#5a5a5a"}
          sectionSize={0}
        />
      </group>
    </>
  );
}
