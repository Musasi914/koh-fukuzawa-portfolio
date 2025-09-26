"use client";

import { useLenis } from "@/lib/LenisProvider";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { MENU_ITEMS, MENU_SUB_ITEMS } from "./constants/menuItems";
import { getMap, createRefCallback } from "@/utils/mapRefs";
export default function HeaderMenu() {
  console.log("HeaderMenu");
  const lenisRef = useLenis();

  const barBgRef = useRef<HTMLDivElement>(null);
  const headerInnerRef = useRef<HTMLDivElement>(null);

  const isMenuOpen = useRef(false);
  const navRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonTopBarRef = useRef<HTMLDivElement>(null);
  const menuButtonBottomBarRef = useRef<HTMLDivElement>(null);
  const menuButtonTextRef = useRef<HTMLDivElement>(null);
  const menuButtonCloseTextRef = useRef<HTMLDivElement>(null);

  const menuItemsRef = useRef<Map<number, HTMLAnchorElement> | null>(null);
  const menuSubItemsRef = useRef<Map<number, HTMLAnchorElement> | null>(null);

  useGSAP((_, contextSafe) => {
    if (!contextSafe) return;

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
      .to(menuButtonBottomBarRef.current, { rotate: 20, duration: 0.2 }, 0.3);

    // メニューボタンのテキストのアニメーション
    const menuButtonTextAnimation = gsap
      .timeline({ paused: true, ease: "none" })
      .fromTo(
        menuButtonTextRef.current,
        { yPercent: 0 },
        { yPercent: -100, duration: 0.3 },
        0
      )
      .fromTo(
        menuButtonCloseTextRef.current,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.3 },
        0
      );

    // navのアニメーション

    // メニュー項目のアニメーション
    const menuItemAnimation = gsap
      .timeline({ paused: true, ease: "power4.out" })
      .fromTo(
        getMap(menuItemsRef) ? Array.from(getMap(menuItemsRef).values()) : [],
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

      // mainをフェード
      gsap.to("#main", {
        opacity: isMenuOpen.current ? 0 : 1,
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
      document.body.style.overflow = isMenuOpen.current ? "hidden" : "unset";

      // メニューバーのアニメーション
      isMenuOpen.current
        ? menuBarAnimatioin.play()
        : menuBarAnimatioin.reverse();

      isMenuOpen.current
        ? menuButtonTextAnimation.play()
        : menuButtonTextAnimation.reverse();
      isMenuOpen.current
        ? menuItemAnimation.play()
        : menuItemAnimation.reverse();
    });

    menuButtonRef.current?.addEventListener("click", onMenuClick);

    return () => {
      menuButtonRef.current?.removeEventListener("click", onMenuClick);
    };
  }, []);

  return (
    <header className="fixed z-50 inset-0 pointer-events-none">
      <div
        ref={headerInnerRef}
        className="relative h-full grid items-start content-between"
      >
        <h1 className="sr-only">福沢コウのポートフォリオサイト</h1>
        {/* メニューボタン */}
        <div className="wrapper absolute left-0 right-0 z-20 flex justify-end items-center mt-24 md:mt-8">
          <button
            type="button"
            ref={menuButtonRef}
            aria-label="メニュー"
            className="grid gap-2 cursor-pointer pointer-events-auto group/menu-button"
          >
            <div className="col-start-1 relative w-full [aspect-ratio:4/1]">
              <span
                className="absolute inset-x-0 bg-accent inline-block w-full mx-auto h-[2px] top-0"
                ref={menuButtonTopBarRef}
              ></span>
              <span
                className="absolute inset-x-0 bg-accent inline-block w-1/2 ml-auto h-[2px] bottom-0"
                ref={menuButtonBottomBarRef}
              ></span>
            </div>
            <div className="col-start-1 row-start-2 font-bold text-base-en text-textgray tracking-[var(--spacing)] group-hover/menu-button:text-foreground transition-colors duration-500 [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]">
              <span ref={menuButtonTextRef} className="inline-block">
                MENU
              </span>
            </div>
            <div className="col-start-1 row-start-2 font-bold text-base-en text-textgray tracking-widest group-hover/menu-button:text-foreground transition-colors duration-500 [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]">
              <span ref={menuButtonCloseTextRef} className="inline-block">
                CLOSE
              </span>
            </div>
          </button>
        </div>

        {/* プログレスバー */}
        <div className="wrapper">
          <div
            ref={barBgRef}
            id="bar-bg"
            className="h-[8px] bg-textgray overflow-hidden"
          >
            <div id="bar-foreground" className="w-0 h-full bg-accent"></div>
          </div>
        </div>

        {/* nav */}
        <nav
          ref={navRef}
          className="absolute wrapper inset-0 min-h-screen z-10 grid overflow-hidden invisible pointer-events-auto"
        >
          <div className="py-32 md:py-12 grid items-end justify-between md:grid-flow-col gap-32 md:gap-0 contain-paint">
            <ul className="font-serif text-8xl-en-uppercase [@media(min-aspect-ratio:4/3)_and_(min-width:48rem)]:text-[11vh] [@media(min-aspect-ratio:8/3)_and_(min-width:48rem)]:text-[8vh] leading-none uppercase row-span-full space-y-8 md:space-y-4">
              {MENU_ITEMS.map((item, index) => (
                <li
                  className="[clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]"
                  key={item.label}
                >
                  <a
                    className="block"
                    href={item.href}
                    ref={createRefCallback(menuItemsRef, index)}
                  >
                    {item.label}
                    <span className="flex items-center gap-2 font-sans text-2xl [@media(min-aspect-ratio:8/3)_and_(min-width:48rem)]:text-base">
                      <span className="inline-block w-8 h-1 bg-foreground"></span>
                      {item.subTitle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <ul className="text-2xl-en">
              {MENU_SUB_ITEMS.map((item, index) => (
                <li
                  className="[clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]"
                  key={item.label}
                >
                  <a
                    ref={createRefCallback(menuSubItemsRef, index)}
                    href={item.href}
                    target="_blank"
                    rel="noopener"
                    className="py-2 flex items-center gap-2"
                  >
                    {item.icon}
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
