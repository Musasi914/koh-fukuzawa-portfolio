import { memo, RefObject } from "react";
import { createRefCallback } from "@/utils/mapRefs";
import { ExternalLinkIcon } from "@/components/ExternalLinkIcon";
import { MENU_ITEMS, MENU_SUB_ITEMS } from "../constants/menuItems";
import { useStore } from "@/store/store";

type MenuNavigationProps = {
  navRef: RefObject<HTMLDivElement | null>;
  menuItemsRef: RefObject<Map<number, HTMLAnchorElement> | null>;
  mainMenuText1Ref: RefObject<Map<number, HTMLDivElement> | null>;
  mainMenuText2Ref: RefObject<Map<number, HTMLDivElement> | null>;
  menuSubItemsRef: RefObject<Map<number, HTMLAnchorElement> | null>;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
};

/**
 * ヘッダーメニューのナビゲーションコンポーネント
 * メニュー項目とサブメニュー項目を含む
 */
export const MenuNavigation = memo(
  ({
    navRef,
    menuItemsRef,
    mainMenuText1Ref,
    mainMenuText2Ref,
    menuSubItemsRef,
    menuButtonRef,
  }: MenuNavigationProps) => {
    const setToPageTopButton = useStore((state) => state.setToPageTopButton);
    return (
      <nav
        id="mainMenu"
        ref={navRef}
        className="absolute wrapper inset-0 min-h-screen z-10 grid invisible pointer-events-auto"
        aria-modal="true"
        aria-labelledby="mainMenuTitle"
      >
        <h2 className="sr-only" id="mainMenuTitle">
          メニュー
        </h2>
        <div className="py-48 [@media(min-aspect-ratio:1/1)_and_(width<48rem)]:py-12 md:py-8 grid items-end justify-between grid-flow-col gap-8 md:gap-0 contain-paint">
          {/* メインメニュー項目 */}
          <ul className="text-8xl-en-uppercase text-shadow-sm [@media(min-aspect-ratio:4/3)_and_(min-width:48rem)]:text-[11vh] [@media(min-aspect-ratio:8/3)_and_(min-width:48rem)]:text-[8vh] [@media(min-aspect-ratio:1/1)_and_(width<48rem)]:text-[8vh] leading-none uppercase row-span-full space-y-[4vh] md:space-y-[2vh]">
            {MENU_ITEMS.map((item, index) => (
              <li
                className="[clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] p-[2px]"
                key={item.label}
              >
                <a
                  className="block"
                  href={item.href}
                  ref={(el) => {
                    createRefCallback(menuItemsRef, index)(el);
                    if (item.href === "#hero") {
                      setToPageTopButton(el);
                    }
                  }}
                >
                  <span className="relative inline-block font-serif [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]">
                    <span
                      className="inline-block"
                      ref={createRefCallback(mainMenuText1Ref, index)}
                    >
                      {item.label}
                    </span>
                    <span
                      ref={createRefCallback(mainMenuText2Ref, index)}
                      aria-hidden="true"
                      className="absolute inline-block w-full h-full bottom-0 left-0"
                    >
                      {item.label}
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-2xl [@media(min-aspect-ratio:4/3)_and_(min-width:48rem)]:text-[3vh] [@media(min-aspect-ratio:8/3)_and_(min-width:48rem)]:text-[2vh] [@media(min-aspect-ratio:8/3)_and_(min-width:48rem)]:text-base [@media(min-aspect-ratio:1/1)_and_(width<48rem)]:text-[2vh]">
                    <span className="inline-block w-8 h-[1px] md:h-[2px] [@media(min-aspect-ratio:8/3)_and_(min-width:48rem)]:h-[1px] bg-foreground"></span>
                    {item.subTitle}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* サブメニュー項目 */}
          <ul className="text-2xl-en space-y-[2vh] md:space-y-0 [@media(min-aspect-ratio:8/3)_and_(min-width:48rem)]:text-[3vh] [@media(min-aspect-ratio:1/1)_and_(width<48rem)]:text-[3vh]">
            {MENU_SUB_ITEMS.map((item, index) => (
              <li
                className="[clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] p-[2px]"
                key={item.label}
              >
                <a
                  ref={createRefCallback(menuSubItemsRef, index)}
                  href={item.href}
                  target="_blank"
                  rel="noopener"
                  className="relative flex items-center gap-4 md:gap-2 w-fit group/sub-menu-item pt-4 md:py-2 lg:pb-1"
                >
                  <span
                    className={`aspect-square ${
                      item.label === "X"
                        ? "mr-1 w-14 md:w-7 [@media(min-aspect-ratio:1/1)_and_(width<48rem)]:w-7"
                        : "w-16 md:w-8 [@media(min-aspect-ratio:1/1)_and_(width<48rem)]:w-8"
                    }  max-w-[2rem]`}
                  >
                    {item.icon}
                  </span>
                  {item.label}
                  <span className="hidden md:inline w-6 max-w-[1.5rem] opacity-0 translate-y-1 group-hover/sub-menu-item:translate-y-0 group-hover/sub-menu-item:opacity-100 transition-all duration-400">
                    <ExternalLinkIcon />
                  </span>
                  <span className="absolute bottom-0 left-0 bg-current w-full h-[2px] inline-block scale-x-0 group-hover/sub-menu-item:scale-x-100 origin-right group-hover/sub-menu-item:origin-left transition-transform duration-400"></span>
                </a>
              </li>
            ))}
          </ul>

          {/* フォーカストラップ */}
          <div
            className="absolute top-0 left-0"
            tabIndex={0}
            onFocus={() => menuButtonRef.current?.focus()}
          ></div>
        </div>
      </nav>
    );
  }
);
