"use client";

import { useRef } from "react";
import ContactForm from "./components/ContactForm";
import { useStore } from "@/store/store";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import gsap from "gsap";
import { ExternalLinkIcon } from "@/components/ExternalLinkIcon";
import { LinearBlock } from "@/components/LinearBlock";
import { useLenis } from "@/lib/LenisProvider";

export default function Contact({ sceneNumber }: { sceneNumber: number }) {
  const contactRef = useRef<HTMLDivElement>(null!);
  const spContactRef = useRef<HTMLDivElement>(null!);
  const setContactProgress = useStore((state) => state.setContactProgress);

  // to page top
  const toPageTopRef = useRef<HTMLDivElement>(null!);
  const toPageTopButton = useStore((state) => state.toPageTopButton);
  const toTopCountDown = useRef({ value: 0 });
  const toTopBgRef = useRef<HTMLDivElement>(null!);
  const canToTopCountDown = useRef(false);
  const lenisRef = useLenis();

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        small: "(max-width: 767px)",
        large: "(min-width: 768px)",
      },
      (ctx) => {
        const { small } = ctx.conditions as { small: boolean; large: boolean };

        if (!small) {
          ScrollTrigger.create({
            trigger: contactRef.current,
            start: "top bottom",
            end: "bottom bottom",
            fastScrollEnd: true,
            preventOverlaps: true,
            onUpdate: ({ progress }) => {
              setContactProgress(progress);

              // progressbar
              const barForegroundProgress = calculateAnimationProgress(
                progress,
                0.1,
                0.9
              );
              gsap.set("#bar-foreground", {
                width: barForegroundProgress * 100 + "%",
              });
              const barForegroundColorChangeProgress =
                calculateAnimationProgress(progress, 0.9, 0.96);
              gsap.set("#bar-foreground", {
                opacity: 1 - barForegroundColorChangeProgress,
              });
              if (progress > 0.96) {
                gsap.set("#bar-foreground", {
                  width: 0,
                  opacity: 1,
                });
              }

              if (progress >= 0.98) {
                canToTopCountDown.current = true;
              } else {
                canToTopCountDown.current = false;
              }
            },
          });
        } else {
          ScrollTrigger.create({
            trigger: spContactRef.current,
            start: "top bottom",
            end: "bottom top",
            fastScrollEnd: true,
            preventOverlaps: true,
            onUpdate: ({ progress }) => {
              setContactProgress(progress);
            },
          });
        }
      }
    );
  }, []);

  // topageTOp用
  useGSAP(() => {
    if (!toPageTopButton) return;
    const mm = gsap.matchMedia();
    mm.add(
      {
        small: "(max-width: 767px)",
        large: "(min-width: 768px)",
      },
      (ctx) => {
        const { small } = ctx.conditions as { small: boolean; large: boolean };
        if (!small) {
          gsap.set(toTopBgRef.current, {
            scaleX: 0,
            transformOrigin: "left",
          });
          ScrollTrigger.observe({
            target: contactRef.current,
            onUp: () => {
              if (!canToTopCountDown.current) return;
              toTopCountDown.current.value = 0;
              gsap.to(toTopBgRef.current, {
                scaleX: 0,
                duration: 1,
              });
            },
            onDown: () => {
              if (!canToTopCountDown.current) return;
              toTopCountDown.current.value = Math.min(
                toTopCountDown.current.value + 5,
                100
              );
              gsap.to(toTopBgRef.current, {
                scaleX: toTopCountDown.current.value / 100,
                duration: 0.3,
                onComplete: () => {
                  if (toTopCountDown.current.value >= 100) {
                    canToTopCountDown.current = false;
                    lenisRef.current?.lenis?.stop();
                    toPageTopButton?.click();
                    toTopCountDown.current.value = 0;
                    setContactProgress(0);
                    gsap.to(toTopBgRef.current, {
                      scaleX: 0,
                      delay: 0.5,
                    });
                  }
                },
              });
            },
          });
        }
      }
    );
  }, [toPageTopButton]);

  return (
    <section
      ref={contactRef}
      className="relative"
      aria-labelledby="contact-title"
    >
      <div ref={spContactRef} className="h-[300vh] md:h-[500vh]">
        <LinearBlock className="rotate-180 md:hidden" />
      </div>
      <div id="contact" className="min-h-screen">
        <LinearBlock />
        <header className="bg-background pt-40 md:pt-24">
          <div className="wrapper">
            <hgroup className="relative flex flex-col-reverse items-center justify-end gap-8 md:gap-4">
              <h2
                className="relative font-bold text-2xl md:text-4xl flex items-center gap-2"
                id="contact-title"
              >
                <span className="inline-block w-8 h-1 bg-foreground"></span>
                お問い合わせ
              </h2>
              <p className="text-8xl-en font-serif">
                <span className="italic text-accent">Contact</span> me
              </p>
            </hgroup>
            <div className="mt-40 md:mt-8 space-y-12 md:space-y-4 text-sub md:text-foreground md:text-center">
              <p>
                Webサイト制作・改善のご依頼やご相談は、下記フォームよりお気軽に
                <span className="inline-block">ご連絡ください。</span>
                <br />
                ご依頼いただいた場合は、詳細を伺うための簡単な質問フォームを
                <span className="inline-block">お送りいたします。</span>
              </p>
              <p>
                当サイトの改善案を教えてくれる先生や、学習仲間を探している方でも
                <span className="inline-block">お気軽にどうぞ！</span>
              </p>
              <p>
                万が一下記フォームから送信できない場合は、
                <a
                  className="relative inline-flex items-center group/google-form"
                  target="_blank"
                  rel="noopener"
                  href="https://docs.google.com/forms/d/e/1FAIpQLScvpQvbJOlfqOEnqct9hfWihKLSBXg0F1ut4JDwJs-VK7XhVw/viewform?usp=header"
                  aria-label="お問い合わせGoogleフォーム"
                >
                  Googleフォーム
                  <span className="w-12 h-12 md:w-4 md:h-4">
                    <ExternalLinkIcon />
                  </span>
                  <span className="absolute bottom-0 left-0 bg-current w-full h-[1px] inline-block scale-x-100 group-hover/google-form:scale-x-0 transition-transform duration-0 group-hover/google-form:duration-300 origin-right"></span>
                  <span className="absolute bottom-0 left-0 bg-current w-full h-[1px] inline-block scale-x-0 group-hover/google-form:scale-x-100 transition-transform duration-0 group-hover/google-form:duration-300 group-hover/google-form:delay-300 origin-left"></span>
                </a>
                からご連絡いただけますと
                <span className="inline-block">幸いです。</span>
                <br />
                いただいた情報はお問い合わせへの対応のみに利用し、第三者に提供することは
                <span className="inline-block">ありません。</span>
              </p>
              <p>是非一緒に素敵なサイトをつくりましょう!</p>
            </div>
          </div>
        </header>
        <div className="bg-background pt-40 md:pt-16 pb-80 md:pb-40">
          <ContactForm />
        </div>
      </div>
      <div
        ref={toPageTopRef}
        className="hidden relative md:grid bg-background border-t border-foreground"
      >
        <button
          onClick={() => toPageTopButton?.click()}
          className="relative z-10 py-20 h-full text-center text-2xl-en font-serif cursor-pointer leading-none"
        >
          Scroll or Click
          <div className="relative w-11/12 max-w-3xs my-4 mx-auto bg-accent-dark h-2 rounded-full overflow-hidden">
            <div
              ref={toTopBgRef}
              className="absolute inset-0 bg-accent origin-left"
            ></div>
          </div>
          TO PAGE TOP
        </button>
      </div>
    </section>
  );
}
