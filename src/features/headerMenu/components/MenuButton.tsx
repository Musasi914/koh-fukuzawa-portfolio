import { RefObject } from "react";

type MenuButtonProps = {
  menuButtonRef: RefObject<HTMLButtonElement | null>;
  menuButtonTopBarRef: RefObject<HTMLDivElement | null>;
  menuButtonBottomBarRef: RefObject<HTMLDivElement | null>;
  menuButtonTextRef: RefObject<HTMLDivElement | null>;
  menuButtonCloseTextRef: RefObject<HTMLDivElement | null>;
  isOpen: boolean;
};

/**
 * ヘッダーメニューのボタンコンポーネント
 * メニューの開閉を制御するボタンとアニメーション用のバーを含む
 */
export function MenuButton({
  menuButtonRef,
  menuButtonTopBarRef,
  menuButtonBottomBarRef,
  menuButtonTextRef,
  menuButtonCloseTextRef,
  isOpen,
}: MenuButtonProps) {
  return (
    <div className="wrapper absolute left-0 right-0 z-20 flex justify-end items-center mt-24 md:mt-8">
      <button
        type="button"
        ref={menuButtonRef}
        aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
        aria-expanded={isOpen}
        aria-controls="mainMenu"
        className="grid gap-8 md:gap-2 cursor-pointer pointer-events-auto font-bold transition-colors text-base-en hover:text-textgray duration-300"
      >
        <div
          aria-hidden="true"
          className="col-start-1 relative w-full [aspect-ratio:4/1]"
        >
          <span
            className="absolute inset-x-0 bg-accent inline-block w-full mx-auto h-[2px] top-0"
            ref={menuButtonTopBarRef}
          ></span>
          <span
            className="absolute inset-x-0 bg-accent inline-block w-1/2 ml-auto h-[2px] bottom-0"
            ref={menuButtonBottomBarRef}
          ></span>
        </div>
        <div
          aria-hidden="true"
          className="col-start-1 row-start-2 md:translate-x-[3px] tracking-[var(--spacing)] [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] text-center"
        >
          <span ref={menuButtonTextRef} className="inline-block">
            MENU
          </span>
        </div>
        <div
          aria-hidden="true"
          className="col-start-1 row-start-2 tracking-widest [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]"
        >
          <span ref={menuButtonCloseTextRef} className="inline-block">
            CLOSE
          </span>
        </div>
      </button>
    </div>
  );
}
