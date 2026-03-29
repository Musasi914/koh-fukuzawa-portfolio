# Web Developer Portfolio

フロントエンドエンジニア向けのポートフォリオサイト。1 ページ内で Hero / About / Skills / Demos / Contact をスクロールで辿り、背景に React Three Fiber によるマルチシーン 3D を配置しています。

## 技術構成

| 領域                       | 主な技術                                                                         |
| -------------------------- | -------------------------------------------------------------------------------- |
| フレームワーク             | Next.js 15（App Router）、React 19、TypeScript                                   |
| スタイル                   | Tailwind CSS v4、Google Fonts（Playfair Display / Noto Sans・Serif JP / Roboto） |
| 3D                         | three.js、@react-three/fiber、drei、@react-three/postprocessing                  |
| アニメーション・スクロール | GSAP（ScrollTrigger / SplitText）、Lenis                                         |
| 状態管理                   | Zustand（シーン進行・各セクション進行・モバイル判定など）                        |
| フォーム・API              | Server Actions、Zod、Resend                                                      |
| 計測                       | Google Analytics（`@next/third-parties/google`）                                 |
| 品質                       | ESLint（`next lint`）、開発時 `r3f-perf`                                         |

開発サーバーは Turbopack（`next dev --turbopack`）。

### ディレクトリの考え方

- `src/app/` … ルーティング、`layout.tsx`（メタデータ・フォント）、`page.tsx`（トップページ構成）
- `src/features/` … 機能単位（`hero` / `about` / `skills` / `demos` / `contact` / `canvas` / `headerMenu` / `loading` など）
- `src/store/` … Zustand ストア
- `src/lib/` … Lenis など横断ユーティリティ

## 実装の工夫

### キャンバスとシーン切り替え

- 全画面固定の `Canvas` 上で、`RenderTexture` とカスタムシェーダーにより複数シーンを合成（`SceneSwitcher`）。
- スクロール由来の `sceneProgress` に応じ、各オフスクリーンシーンの更新（`frames`）と、重い 3D（Skills / Demos / Contact）のマウントタイミングを段階化し、初期〜前半の負荷を抑える。
- 幅 768px 未満では Skills の GLB・テクスチャ群を読み込まず、軽量な 2D で内容を説明。

### WebGL まわりのパフォーマンス

- `dpr={1}` でピクセル負荷を抑制。
- `gl.powerPreference` をモバイルでは `low-power`、それ以外は `high-performance` に切り替え。
- ポストプロセスは `multisampling={0}`。Skills 進行に応じてエフェクトを外し、後半の GPU 負荷を下げる。

### ローディング

- drei の `useProgress` と `window` の `load` を揃えてからローディング UI を解除（フォント等の取りこぼし対策）。
- ロード中は Lenis を停止し、スクロールと表示の不整合を防ぐ。

### お問い合わせ

- Server Actions で送信。入力は Zod で検証。メール送信に Resend（要環境変数）。

## セットアップ

```bash
npm install
```

プロジェクトルートに `.env.local` を作成し、下記の環境変数を設定してください（お問い合わせを動かす場合）。

### 環境変数

| 変数名           | 説明                                                 |
| ---------------- | ---------------------------------------------------- |
| `RESEND_API_KEY` | Resend の API キー（お問い合わせフォーム送信に使用） |

## スクリプト

| コマンド        | 説明                      |
| --------------- | ------------------------- |
| `npm run dev`   | 開発サーバー（Turbopack） |
| `npm run build` | 本番ビルド                |
| `npm run start` | 本番サーバー起動          |
| `npm run lint`  | ESLint                    |

---

## デザイン・実装メモ（内部向け）

### Typography

- Hero 内の一部でセリフを使用（例: `<span className="font-serif text-xl">3D</span>`）。

### 間隔・表示

- Hero: `mb-4`、セクション周り: `py-8` など既存ユーティリティに合わせる。
- ボタンで表示するセクションは `autoAlpha`、スクロールで現れるセクションは `opacity` で制御する方針。

### レスポンシブの分岐

- **ページの DOM セクション**: GSAP `matchMedia` で SP / PC を分岐。
- **Canvas**: `isMobile`（幅 767px 以下）や初期化状態に合わせて分岐。

### メディアクエリ例

`min-aspect-ratio: 8/3` かつ `min-width: 48rem` 向けの調整あり（レイアウト用）。
