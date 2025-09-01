import { PerspectiveCamera } from "@react-three/drei";

export default function SkillsScene({
  isActive,
}: {
  isActive: boolean;
}) {
  console.log("skillsScene");
  return (
    <>
      <color attach="background" args={["#007200"]} />
      <group>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} />
        <mesh position={[2, 0, 0]}>
          <boxGeometry />
          <meshBasicMaterial color="yellow" />
        </mesh>
      </group>
    </>
  );
}
