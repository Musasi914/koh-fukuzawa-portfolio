import { RefObject } from "react";
import { createRefCallback } from "@/utils/mapRefs";
import { DEMOS_DATA } from "../constants/demosData";
import DemoItem from "./DemoItem";

type DemosListProps = {
  demosDescriptionWrapperRef: RefObject<HTMLDivElement | null>;
  demosDescriptionRef: RefObject<Map<number, HTMLElement> | null>;
  demosDescriptionMarkerRef: RefObject<Map<number, HTMLElement> | null>;
};

/**
 * デモリストコンポーネント
 * デモアイテムとマーカーを含む
 */
export function DemosList({
  demosDescriptionWrapperRef,
  demosDescriptionRef,
  demosDescriptionMarkerRef,
}: DemosListProps) {
  return (
    <div className="md:h-[600vh] relative contain-paint">
      <div
        ref={demosDescriptionWrapperRef}
        className="sp-wrapper md:sticky top-0 md:h-screen wrapper md:grid items-center content-end py-8 text-center space-y-80 md:space-y-0"
      >
        {DEMOS_DATA.map((data) => {
          return (
            <DemoItem
              key={data.id}
              data={data}
              demosDescriptionRef={demosDescriptionRef}
              demosDescriptionMarkerRef={demosDescriptionMarkerRef}
            />
          );
        })}
      </div>

      {/* tabで移動用のマーカー */}
      <div className="absolute top-0 left-0 h-full grid content-around">
        {DEMOS_DATA.map((data) => {
          return (
            <div
              key={data.id}
              ref={createRefCallback(demosDescriptionMarkerRef, data.id)}
            />
          );
        })}
      </div>
    </div>
  );
}
