"use client";

import { useLenis } from "@/lib/LenisProvider";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { MENU_ITEMS, MENU_SUB_ITEMS } from "./constants/menuItems";
import { getMap, createRefCallback } from "@/utils/mapRefs";
import ProgressBar from "../progressBar/ProgressBar";
import ExternalLinkIcon from "@/components/ExternalLinkIcon";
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

    // メニュー項目のアニメーション
    const menuItemAnimation = gsap
      .timeline({ paused: true })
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
      document.body.style.overflow = isMenuOpen.current ? "hidden" : "unset";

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

    // 項目クリック時
    const onClickMenuItem = (index: number) => {
      const moveTarget = document.querySelector(MENU_ITEMS[index].href);

      isMenuOpen.current = false;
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
            opacity: 1,
            duration: 0.4,
          });

          // 背景消す
          gsap.to(navBgRef.current, {
            opacity: 0,
            duration: 0.5,
            delay: 0.1,
          });

          menuItemAnimation.reverse();
        },
      });
    };

    for (const [index, el] of getMap(menuItemsRef)) {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        onClickMenuItem(index);
      });
    }

    return () => {
      menuButtonRef.current?.removeEventListener("click", onMenuClick);
      for (const [index, el] of getMap(menuItemsRef)) {
        el.removeEventListener("click", (e) => {
          e.preventDefault();
          onClickMenuItem(index);
        });
      }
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
        <ProgressBar barBgRef={barBgRef as React.RefObject<HTMLDivElement>} />

        <div
          ref={navBgRef}
          className="absolute inset-0 bg-background opacity-0"
        ></div>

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
                    className="block group/menu-item"
                    href={item.href}
                    ref={createRefCallback(menuItemsRef, index)}
                  >
                    <span className="relative inline-block [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]">
                      <span className="opacity-0">{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="absolute w-full h-full bottom-0 left-0 transition-transform duration-600 group-hover/menu-item:-translate-y-full"
                      >
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute w-full h-full bottom-0 left-0 translate-y-full transition-transform duration-600 group-hover/menu-item:translate-y-0"
                      >
                        {item.label}
                      </span>
                    </span>
                    <span className="flex items-center gap-2 font-sans text-2xl [@media(min-aspect-ratio:8/3)_and_(min-width:48rem)]:text-base">
                      <span className="inline-block w-8 h-1 bg-foreground"></span>
                      {item.subTitle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <ul className="text-2xl-en mb-4">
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
                    className="relative py-2 flex items-center gap-2 w-fit group/sub-menu-item"
                  >
                    {item.icon}
                    {item.label}
                    <span className="w-6 opacity-0 translate-y-1 group-hover/sub-menu-item:translate-y-0 group-hover/sub-menu-item:opacity-100 transition-all duration-500">
                      <ExternalLinkIcon />
                    </span>
                    <span className="absolute bottom-0 left-0 bg-current w-0 h-[2px] inline-block group-hover/sub-menu-item:w-full transition-all duration-500"></span>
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
