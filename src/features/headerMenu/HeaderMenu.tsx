"use client";

import { useLenis } from "@/lib/LenisProvider";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import { MENU_ITEMS } from "./constants/menuItems";
import { getMap } from "@/utils/mapRefs";
import { ProgressBar } from "../progressBar/ProgressBar";
import { MenuButton } from "./components/MenuButton";
import { MenuNavigation } from "./components/MenuNavigation";
import { SplitText } from "gsap/SplitText";

export default function HeaderMenu() {
  const lenisRef = useLenis();

  const barBgRef = useRef<HTMLDivElement>(null);
  const headerInnerRef = useRef<HTMLDivElement>(null);

  const isMenuOpen = useRef(false);
  const navRef = useRef<HTMLDivElement>(null);
  const navBgRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonTopBarRef = useRef<HTMLDivElement>(null);
  const menuButtonBottomBarRef = useRef<HTMLDivElement>(null);
  const menuButtonTextRef = useRef<HTMLDivElement>(null);
  const menuButtonCloseTextRef = useRef<HTMLDivElement>(null);

  const menuItemsRef = useRef<Map<number, HTMLAnchorElement> | null>(null);
  const mainMenuText1Ref = useRef<Map<number, HTMLDivElement> | null>(null);
  const mainMenuText2Ref = useRef<Map<number, HTMLDivElement> | null>(null);
  const menuSubItemsRef = useRef<Map<number, HTMLAnchorElement> | null>(null);

  // aria用menuOpen
  const [isOpen, setIsOpen] = useState(false);
  const triggerFocusRef = useRef<Element>(null);

  // アニメーション用
  const mainMenuText1SplitRef = useRef<SplitText[]>([]);
  const mainMenuText2SplitRef = useRef<SplitText[]>([]);

  useGSAP((_, contextSafe) => {
    if (!contextSafe) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        small: "(max-width: 767px)",
        large: "(min-width: 768px)",
      },
      (ctx) => {
        const { small } = ctx.conditions as { small: boolean; large: boolean };
        // メニューバーのアニメーション
        const menuBarAnimatioin = gsap
          .timeline({ paused: true, ease: "none" })
          .fromTo(
            menuButtonTopBarRef.current,
            { top: "0%", yPercent: 0 },
            { top: "50%", yPercent: -50, duration: 0.2 },
            0
          )
          .fromTo(
            menuButtonBottomBarRef.current,
            { top: "100%", yPercent: -100, width: "50%" },
            {
              top: "50%",
              yPercent: -50,
              width: "100%",
              duration: 0.2,
            },
            0
          )
          .to(menuButtonTopBarRef.current, { rotate: -20, duration: 0.2 }, 0.3)
          .to(
            menuButtonBottomBarRef.current,
            { rotate: 20, duration: 0.2 },
            0.3
          );

        // メニューボタンのテキストのアニメーション
        const menuButtonTextSplit = SplitText.create(
          menuButtonTextRef.current,
          {
            type: "chars",
          }
        );
        const menuButtonCloseTextSplit = SplitText.create(
          menuButtonCloseTextRef.current,
          {
            type: "chars",
          }
        );
        const menuButtonTextAnimation = gsap
          .timeline({ paused: true })
          .fromTo(
            menuButtonTextSplit.chars,
            { yPercent: 0 },
            { yPercent: -100, duration: 0.3, stagger: 0.02 },
            0
          )
          .fromTo(
            menuButtonCloseTextSplit.chars,
            { yPercent: 100 },
            { yPercent: 0, duration: 0.3, stagger: 0.02 },
            0
          );

        // メニュー項目のアニメーション
        const menuItemAnimation = gsap
          .timeline({ paused: true })
          .fromTo(
            getMap(menuItemsRef)
              ? Array.from(getMap(menuItemsRef).values())
              : [],
            {
              yPercent: 100,
              opacity: 0,
            },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.05,
            }
          )
          .fromTo(
            getMap(menuSubItemsRef)
              ? Array.from(getMap(menuSubItemsRef).values())
              : [],
            {
              yPercent: 100,
              opacity: 0,
            },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.25,
              stagger: 0.05,
            },
            0.25
          );

        const onMenuClick = contextSafe(() => {
          isMenuOpen.current = !isMenuOpen.current;
          setIsOpen((prev) => !prev);

          // 開く時フォーカスをリストの最初に
          if (isMenuOpen.current && !small) {
            triggerFocusRef.current = document.activeElement;
            gsap.delayedCall(0.2, () => menuItemsRef.current?.get(0)?.focus());
          } else {
            gsap.delayedCall(
              0.2,
              () =>
                triggerFocusRef.current instanceof HTMLElement &&
                triggerFocusRef.current.focus()
            );
          }

          // mainをフェード
          gsap.to("#main", {
            autoAlpha: isMenuOpen.current ? 0 : 1,
            delay: isMenuOpen.current ? 0 : 0.2,
            duration: 0.5,
          });

          // navをフェード
          gsap.to(navRef.current, {
            autoAlpha: isMenuOpen.current ? 1 : 0,
            duration: 0.5,
          });

          // ボディのスクロールを制御
          isMenuOpen.current
            ? lenisRef.current?.lenis?.stop()
            : lenisRef.current?.lenis?.start();
          document.body.style.overflow = isMenuOpen.current
            ? "hidden"
            : "unset";

          // メニューバーのアニメーション
          isMenuOpen.current
            ? menuBarAnimatioin.play()
            : menuBarAnimatioin.reverse();

          // メニューボタンのテキストのアニメーション
          isMenuOpen.current
            ? menuButtonTextAnimation.play()
            : menuButtonTextAnimation.reverse();

          // メニュー項目のアニメーション
          isMenuOpen.current
            ? menuItemAnimation.play()
            : menuItemAnimation.reverse();
        });

        menuButtonRef.current?.addEventListener("click", onMenuClick);

        // esc押下で閉じる
        const onEscapeKeydown = (e: KeyboardEvent) => {
          if (e.code === "Escape") onMenuClick();
        };
        navRef.current?.addEventListener("keydown", onEscapeKeydown);

        // 項目クリック時
        const onClickMenuItem = contextSafe((index: number) => {
          if (!navBgRef.current) return;
          navBgRef.current.style.display = "block";
          const moveTarget = document.querySelector(MENU_ITEMS[index].href);

          isMenuOpen.current = false;
          setIsOpen(false);
          menuButtonTextAnimation.reverse();

          // navをフェード
          gsap.to(navRef.current, {
            autoAlpha: 0,
            duration: 0.2,
          });

          // 背景が出現して、消える
          gsap.to(navBgRef.current, {
            opacity: 1,
            duration: 0.2,
            onComplete: () => {
              if (moveTarget) {
                moveTarget.scrollIntoView({
                  block: index !== 0 ? "center" : "start",
                });
              } else {
                location.hash = MENU_ITEMS[index].href;
              }
              // ボディのスクロールを制御
              lenisRef.current?.lenis?.start();
              document.body.style.overflow = "unset";

              // menu周り
              menuBarAnimatioin.reverse();

              // mainをフェード
              gsap.to("#main", {
                autoAlpha: 1,
                duration: 0.4,
              });

              // 背景消す
              gsap.to(navBgRef.current, {
                opacity: 0,
                duration: 0.5,
                delay: 0.1,
                onComplete: () => {
                  if (navBgRef.current) navBgRef.current.style.display = "none";
                },
              });

              menuItemAnimation.reverse();
            },
          });
        });

        // 各メニューアイテムのクリックハンドラーを保存するMap
        const menuItemClickHandlers = new Map<
          number,
          (e: MouseEvent) => void
        >();

        for (const [index, el] of getMap(menuItemsRef)) {
          const clickHandler = (e: MouseEvent) => {
            e.preventDefault();
            onClickMenuItem(index);
          };
          menuItemClickHandlers.set(index, clickHandler);
          el.addEventListener("click", clickHandler);
        }

        if (!small) {
          // pc メインメニュー項目のホバー時のアニメーション
          for (const [index] of MENU_ITEMS.entries()) {
            const text1 = getMap(mainMenuText1Ref).get(index);
            const text2 = getMap(mainMenuText2Ref).get(index);
            if (!text1 || !text2) return;
            mainMenuText1SplitRef.current[index] = SplitText.create(text1, {
              type: "chars",
            });
            mainMenuText2SplitRef.current[index] = SplitText.create(text2, {
              type: "chars",
            });
            gsap.set(mainMenuText2SplitRef.current[index].chars, {
              yPercent: 100,
            });
          }

          const onMouseMainItemEnter = contextSafe((index: number) => {
            const text1 = mainMenuText1SplitRef.current[index].chars;
            const text2 = mainMenuText2SplitRef.current[index].chars;
            gsap.to(text1, {
              yPercent: -100,
              opacity: 0,
              duration: 0.35,
              stagger: 0.03,
              onComplete: () => {
                gsap.set(text1, {
                  yPercent: 0,
                  opacity: 1,
                });
              },
            });
            gsap.to(text2, {
              yPercent: 0,
              duration: 0.35,
              stagger: 0.03,
              onComplete: () => {
                gsap.set(text2, {
                  yPercent: 100,
                });
              },
            });
          });

          for (const [index, el] of getMap(menuItemsRef)) {
            el.addEventListener("mouseenter", () =>
              onMouseMainItemEnter(index)
            );
          }

          return () => {
            menuButtonRef.current?.removeEventListener("click", onMenuClick);
            navRef.current?.removeEventListener("keydown", onEscapeKeydown);
            for (const [index] of MENU_ITEMS.entries()) {
              mainMenuText1SplitRef.current[index]?.revert();
              mainMenuText2SplitRef.current[index]?.revert();
            }
            for (const [index, el] of getMap(menuItemsRef)) {
              el.removeEventListener("mouseenter", () =>
                onMouseMainItemEnter(index)
              );
            }
          };
        }

        return () => {
          menuButtonRef.current?.removeEventListener("click", onMenuClick);
          navRef.current?.removeEventListener("keydown", onEscapeKeydown);
          for (const [index, el] of getMap(menuItemsRef)) {
            const clickHandler = menuItemClickHandlers.get(index);
            if (clickHandler) {
              el.removeEventListener("click", clickHandler);
            }
          }
          menuItemClickHandlers.clear();
        };
      }
    );
  }, []);

  return (
    <header className="fixed z-50 inset-0 pointer-events-none">
      <div
        ref={headerInnerRef}
        className="relative h-full grid items-start content-between"
      >
        {/* メニューボタン */}
        <MenuButton
          menuButtonRef={menuButtonRef}
          menuButtonTopBarRef={menuButtonTopBarRef}
          menuButtonBottomBarRef={menuButtonBottomBarRef}
          menuButtonTextRef={menuButtonTextRef}
          menuButtonCloseTextRef={menuButtonCloseTextRef}
          isOpen={isOpen}
        />

        {/* プログレスバー */}
        <ProgressBar barBgRef={barBgRef as React.RefObject<HTMLDivElement>} />

        {/* ナビゲーション背景 */}
        <div
          ref={navBgRef}
          className="hidden absolute inset-0 bg-background opacity-0"
        ></div>

        {/* ナビゲーション */}
        <MenuNavigation
          navRef={navRef}
          menuItemsRef={menuItemsRef}
          mainMenuText1Ref={mainMenuText1Ref}
          mainMenuText2Ref={mainMenuText2Ref}
          menuSubItemsRef={menuSubItemsRef}
          menuButtonRef={menuButtonRef}
        />
      </div>
    </header>
  );
}
