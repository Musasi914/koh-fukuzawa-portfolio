import { HERO_2_TEXT } from "../constants";
import { RefObject } from "react";

type Hero2SectionProps = {
  hero2Ref: RefObject<HTMLElement | null>;
  hero2_1Ref: RefObject<HTMLElement | null>;
  hero2_2Ref: RefObject<HTMLElement | null>;
  hero2_3Ref: RefObject<HTMLDivElement | null>;
};

/**
 * Hero2セクション
 * 3つのサブセクションで構成される哲学の詳細説明
 */
export function Hero2Section({
  hero2Ref,
  hero2_1Ref,
  hero2_2Ref,
  hero2_3Ref,
}: Hero2SectionProps) {
  return (
    <section
      ref={hero2Ref}
      className="md:h-[900vh] relative md:contain-paint bg-background md:bg-transparent"
      aria-labelledby="hero2-title"
    >
      <div className="md:sticky top-0 md:h-screen wrapper flex flex-wrap md:grid grid-wrapper space-y-60 md:space-y-0">
        <section
          ref={hero2_1Ref}
          className="flex-1 basis-[12rem] md:absolute hero2__anim col-span-5 col-start-2 row-start-3 row-span-full mask-left-to-right text-center"
        >
          <h3 className="font-serif text-2xl-jp-serif lg:text-4xl">
            動きとデザインで
            <br />
            引き込ませるWeb制作
          </h3>
        </section>
        <section
          ref={hero2_2Ref}
          className="flex-1 basis-[12rem] md:absolute hero2__anim col-span-5 col-end-13 row-start-10 row-span-full mask-left-to-right text-center"
        >
          <h3 className="font-serif text-2xl-jp-serif lg:text-4xl">
            技術と知識を活用した
            <br />
            AIでは作れない体験
          </h3>
        </section>
        <hr className="md:hidden basis-full flex-1 bg-accent text-accent" />
        <div
          ref={hero2_3Ref}
          className="mask-left-to-right col-span-full row-span-full flex flex-wrap mx-auto md:mx-0 md:grid grid-cols-subgrid pb-12 space-y-60 md:space-y-0"
        >
          {HERO_2_TEXT.map((item, index) => (
            <section
              key={index}
              className={`col-span-4 col-start-${
                index * 4 + 1
              } self-end flex-1 basis-[12rem]`}
            >
              <h3 className="text-2xl-jp-serif lg:text-4xl font-serif text-center">
                {item.title.map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < item.title.length - 1 && <br />}
                  </span>
                ))}
              </h3>
              <p className="flex flex-col w-fit mx-auto text-center text-textgray md:text-xs lg:text-base mt-12 md:mt-4 leading-snug">
                {item.text.map((text, index) => (
                  <span key={index}>{text}</span>
                ))}
              </p>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
