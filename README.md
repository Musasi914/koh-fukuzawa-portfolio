・AI 　リファクタリング　ちょっとずつ
・一通りつくったらデザインアワードサイトで色々吸収してく
・headiingmaps
・lenis 設定
・アクセシビリティ　色、キーボード、スクリーンリーダーチェック
・メニュー周り特に
・テキストが隠されているとき＝ aria-hidden? display=none?
・リンクのホバーアニメーションの統一　ハンバーガー後
・モーダルハンバーガーのアクセシビリティ

## Typography

・hero
一部 serif <span className="font-serif text-xl">3D</span>

## 間隔

hero mb-4

py-8

ボタンで表示される section は autoAlpha,スクロールで表示される section は opacity で＾

sp pc について
page section の分岐は gsap.matchmedia で行う
page canvas の分岐は isSp isInitialized

[@media(min-aspect-ratio:8/3)_and_(min-width:48rem)]
