"use client";

import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

const MENU_ITEMS = [
  {
    label: "top",
    href: "#hero",
  },
  {
    label: "about",
    href: "#about",
  },
  {
    label: "skills",
    href: "#skills",
  },
  {
    label: "demos",
    href: "#demos",
  },
  {
    label: "contact",
    href: "#contact",
  },
];

const PROGRESS_BAR_HEIGHT = 8;

export default function HeaderMenu() {
  const barBgRef = useRef<HTMLDivElement>(null);
  const headerInnerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!headerInnerRef.current || !barBgRef.current) return;
    headerInnerRef.current.style.transform = "translateY(100%)";
    barBgRef.current.style.height = `${PROGRESS_BAR_HEIGHT}px`;
    const upMoveTarget = document.querySelectorAll(
      ".up-move-target"
    ) as NodeListOf<HTMLDivElement>;

    ScrollTrigger.observe({
      type: "wheel",
      onUp: () => {
        if (!barBgRef.current || !headerInnerRef.current) return;
        barBgRef.current.style.height = "1px";
        headerInnerRef.current.style.transform = "none";
        for (const el of upMoveTarget) {
          el.style.transform = `translateY(-${headerInnerRef.current.offsetHeight}px)`;
        }
      },
      onDown: () => {
        if (!barBgRef.current || !headerInnerRef.current) return;
        headerInnerRef.current.style.transform = "translateY(100%)";
        barBgRef.current.style.height = `${PROGRESS_BAR_HEIGHT}px`;
        for (const el of upMoveTarget) {
          el.style.transform = "none";
        }
      },
    });
  });

  return (
    <header className="fixed bottom-0 inset-x-0 z-50 wrapper pointer-events-none">
      <div
        ref={headerInnerRef}
        className="relative transition-transform h-16 grid content-center items-center"
      >
        <div
          ref={barBgRef}
          id="bar-bg"
          className={`absolute bottom-full w-full h-[${PROGRESS_BAR_HEIGHT}px] bg-textgray overflow-hidden transition-all`}
        >
          <div id="bar-foreground" className="w-0 h-full bg-accent"></div>
        </div>
        <h1 className="sr-only">福沢コウのポートフォリオサイト</h1>
        <nav className="h-16 overflow-hidden">
          <ul className="font-serif text-2xl-en flex items-center justify-between gap-12 uppercase">
            {MENU_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  className="inline-block p-4 pointer-events-auto"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
