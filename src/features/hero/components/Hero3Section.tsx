import { createRefCallback } from "@/utils/mapRefs";
import { HERO_3_TEXT } from "../constants";
import { RefObject } from "react";

type Hero3SectionProps = {
  hero3Ref: RefObject<HTMLDivElement | null>;
  hero3TextRef: RefObject<Map<number, HTMLSpanElement> | null>;
};

/**
 * Hero3セクション（To be...）
 * 目指す職種・役割のリストを表示
 */
export function Hero3Section({ hero3Ref, hero3TextRef }: Hero3SectionProps) {
  return (
    <div className="hidden md:block h-[525vh] relative contain-paint">
      <div
        ref={hero3Ref}
        className="sticky top-0 h-screen wrapper py-8 pb-12 grid mask-left-to-right"
      >
        <div className="self-end">
          <p className="italic text-accent font-bold font-serif text-2xl-en">
            To be...
          </p>
          <ul className="text-4xl-en font-bold">
            {HERO_3_TEXT.map((text, index) => (
              <li className="" key={index}>
                <span
                  ref={createRefCallback(hero3TextRef, index)}
                  className="block mask-left-to-right"
                >
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
