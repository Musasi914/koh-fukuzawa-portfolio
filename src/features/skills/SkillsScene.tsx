import { memo } from "react";
import { HouseModel } from "./components/HouseModel";

const MemorizedHouseModel = memo(HouseModel);

export default function SkillsScene({ isActive }: { isActive: boolean }) {
  return (
    <>
      <color attach="background" args={["#1e0c04"]} />
      <MemorizedHouseModel isActive={isActive} />
    </>
  );
}
