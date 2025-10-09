import { RefObject } from "react";

type MenuButtonProps = {
  menuButtonRef: RefObject<HTMLButtonElement | null>;
  menuButtonTopBarRef: RefObject<HTMLDivElement | null>;
  menuButtonBottomBarRef: RefObject<HTMLDivElement | null>;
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
        className="grid gap-8 md:gap-2 cursor-pointer pointer-events-auto font-bold text-base-en py-2 group/menuButton"
      >
        <div
          aria-hidden="true"
          className="col-start-1 relative w-40 max-w-[4rem] md:max-w-[4.5rem] md:w-12 [aspect-ratio:3.4/1]"
        >
          <span
            className="absolute inset-x-0 transition-colors duration-500 bg-textgray group-hover/menuButton:bg-foreground inline-block w-full mx-auto h-[2px] top-0"
            ref={menuButtonTopBarRef}
          ></span>
          <span
            className="absolute inset-x-0 transition-colors duration-500 bg-textgray group-hover/menuButton:bg-foreground inline-block w-1/2 ml-auto h-[2px] bottom-0"
            ref={menuButtonBottomBarRef}
          ></span>
        </div>
      </button>
    </div>
  );
}
