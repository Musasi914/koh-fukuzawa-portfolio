import { PerspectiveCamera } from "@react-three/drei";

export default function ContactScene({ isActive }: { isActive: boolean }) {
  console.log("contactScene");
  return (
    <>
      <color attach="background" args={["#7b0071"]} />
      <group>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} />
        <mesh position={[-2, 0, 0]}>
          <boxGeometry />
          <meshBasicMaterial color="blue" />
        </mesh>
      </group>
    </>
  );
}
