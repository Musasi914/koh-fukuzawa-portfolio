import { memo } from "react";
import { HouseModel } from "./components/HouseModel";

const MemoizedHouseModel = memo(HouseModel);

export default function SkillsScene({ isActive }: { isActive: boolean }) {
  // デバッグ用ログ（開発環境のみ）
  if (process.env.NODE_ENV === "development") {
    // console.log("skillsScene");
  }

  return (
    <>
      <color attach="background" args={["#1e0c04"]} />
      <MemoizedHouseModel isActive={isActive} />
    </>
  );
}
