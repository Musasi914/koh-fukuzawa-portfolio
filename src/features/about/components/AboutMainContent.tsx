import { RefObject } from "react";

type AboutMainContentProps = {
  mainText1Ref: RefObject<HTMLParagraphElement | null>;
  mainText2Ref: RefObject<HTMLParagraphElement | null>;
  mainText3Ref: RefObject<HTMLParagraphElement | null>;
};

/**
 * Aboutセクションのメインコンテンツ
 * 3つの本文テキストを表示
 */
export function AboutMainContent({
  mainText1Ref,
  mainText2Ref,
  mainText3Ref,
}: AboutMainContentProps) {
  return (
    <div className="sp-wrapper col-span-5 col-start-1 row-span-full content-center space-y-24 md:space-y-8 md:mt-[1rem] [@media(min-aspect-ratio:965/832)_and_(width>=48rem)_and_(width<64rem)]:text-[2vh] [@media(min-aspect-ratio:1024/680)_and_(width>=64rem)_and_(width<80rem)]:text-[2vh] [@media(min-aspect-ratio:1280/650)_and_(width>=80rem)]:text-[2vh]">
      <p
        ref={mainText1Ref}
        className="mask-left-to-right mt-40 md:mt-0 text-sub md:text-foreground"
      >
        <span className="font-bold text-accent text-2xl">
          私のキャリアは最悪でした。
        </span>
        中退後の不安定な時期を経てリゾートホテルで住み込みで働いていた頃、「このままではいけない」という強い思いから、2023年、偶然手にしたWebデザインの本をきっかけに独学を始めました。当初はパソコン初心者でHTMLの基礎からの学習でしたが、自分を信じて学習を続け、数カ月後に就職。Web更新の業務に携わりながら、awwwardsやFWAに掲載される海外のWebサイトに憧れ、「将来的にはこうした体験を届けたい」という強烈なモチベーションを
        <span className="inline-block">得ました。</span>
      </p>
      <p ref={mainText2Ref} className="mask-left-to-right">
        しかし、数ヶ月で業務に慣れるとより挑戦的な環境を求めるようになり、会社の方針や技術スタックに将来性を見出せず退職。2025年2月からは専念して独学に取り組み、セマンティックマークアップを研究していた会社時代とは一転、GSAPやThree.js、WebGLなどの動きのある表現技術を中心にスキルを磨いています。勉強することは尽きず、学びの過程そのものが
        <span className="inline-block">楽しみです。</span>
      </p>
      <p ref={mainText3Ref} className="mask-left-to-right">
        AIは既存の情報収集・分析には強みがありますが、高度なコード生成はまだ難しいと感じています。だからこそ、自らその水準に到達し、創造的で価値あるWeb体験を提供できるエンジニアを目指しています。このポートフォリオは、その歩みの
        <span className="inline-block">一端です。</span>
      </p>
    </div>
  );
}
