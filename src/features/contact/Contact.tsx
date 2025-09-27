"use client";

import { useRef } from "react";
import ContactForm from "./components/ContactForm";
import { useStore } from "@/store/store";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { calculateAnimationProgress } from "@/utils/manageProgress";
import gsap from "gsap";
import ExternalLinkIcon from "@/components/ExternalLinkIcon";

export default function Contact({ sceneNumber }: { sceneNumber: number }) {
  const contactRef = useRef<HTMLDivElement>(null!);
  const setContactProgress = useStore((state) => state.setContactProgress);

  useGSAP(() => {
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
        const barForegroundColorChangeProgress = calculateAnimationProgress(
          progress,
          0.9,
          0.96
        );
        gsap.set("#bar-foreground", {
          opacity: 1 - barForegroundColorChangeProgress,
        });
        if (progress > 0.96) {
          gsap.set("#bar-foreground", {
            width: 0,
            opacity: 1,
          });
        }
      },
    });
  }, []);
  return (
    <section
      ref={contactRef}
      className="relative"
      aria-labelledby="contact-title"
    >
      <div className="h-[300vh]"></div>
      <div id="contact">
        <div className="bg-linear-to-b from-transparent to-background h-[20vh]"></div>
        <div className="min-h-screen grid place-items-center bg-background py-20">
          <div className="wrapper">
            <hgroup className="flex flex-row-reverse items-end justify-end gap-8">
              <h2
                className="font-bold text-4xl flex items-center gap-2"
                id="contact-title"
              >
                <span className="inline-block w-8 h-1 bg-foreground"></span>
                お問い合わせ
              </h2>
              <p className="text-8xl-en font-serif italic">
                <span className="italic text-accent">Contact</span> me
              </p>
            </hgroup>
            <div className="mt-8 space-y-4">
              <p>
                Webサイト制作・改善のご依頼やご相談は、下記フォームよりお気軽にご連絡ください。
                <br />
                ご依頼いただいた場合は、詳細を伺うための簡単な質問フォームをお送りいたします。
              </p>
              <p>
                当サイトの改善案を教えてくれる先生や、学習仲間を探している方でもお気軽にどうぞ！
              </p>
              <p>
                万が一下記フォームから送信できない場合は、
                <a
                  className="relative inline-flex items-center group/google-form"
                  target="_blank"
                  rel="noopener"
                  href="https://docs.google.com/forms/d/e/1FAIpQLScvpQvbJOlfqOEnqct9hfWihKLSBXg0F1ut4JDwJs-VK7XhVw/viewform?usp=header"
                >
                  Googleフォーム
                  <span className="w-4 h-4">
                    <ExternalLinkIcon />
                  </span>
                  <span className="absolute bottom-0 left-0 bg-current w-full h-[1px] inline-block scale-x-100 group-hover/google-form:scale-x-0 transition-transform duration-500 origin-right"></span>
                </a>
                からご連絡いただけますと幸いです。
                <br />
                いただいた情報はお問い合わせへの対応のみに利用し、第三者に提供することはありません。
              </p>
              <p>是非一緒に素敵なサイトをつくりましょう!</p>
            </div>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
