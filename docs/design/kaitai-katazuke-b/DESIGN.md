---
version: alpha
name: Warm Orange Pop Home Buyback Service LP
description: 集中線つきの黄色いファーストビューに、朱赤の帯見出しと濃い茶色の極太文字を組み合わせた訴求型 LP。セクションの地はベージュと淡いピンクを交互に使う。作業着スタッフの写真とイラストで親しみやすさを出し、WEB・LINE・電話の 3 連 CTA を何度も置いて問い合わせへつなげる。
colors:
  primary: '#FE3501'
  background: '#F4EEE2'
  background-alt: '#FFDAD1'
  surface: '#FFFFFE'
  text: '#492510'
  dark-section: '#6B3420'
  accent-1: '#FEF283'
  line: '#FFB8A6'
  cta: '#FF3601'
  on-cta: '#FFFFFF'
  accent-2: '#01A403'
  accent-3: '#1E8FD8'
  secondary: '#FD730C'
  text-muted: '#C9B59F'
  primary-accessible: '#E22F01'
  cta-accessible: '#E12F00'
typography:
  display:
    fontFamily: Dela Gothic One
    fontSize: 40px
    fontWeight: 900
    lineHeight: 1.2
  headline-lg:
    fontFamily: Noto Sans JP
    fontSize: 24px
    fontWeight: 900
    lineHeight: 1.4
    letterSpacing: 0.05em
  headline-md:
    fontFamily: Noto Sans JP
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0.02em
  headline-sm:
    fontFamily: Noto Sans JP
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.5
  body-md:
    fontFamily: Noto Sans JP
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.7
  note:
    fontFamily: Noto Sans JP
    fontSize: 10px
    fontWeight: 500
    lineHeight: 1.5
  accent:
    fontFamily: Noto Sans JP
    fontSize: 20px
    fontWeight: 900
    lineHeight: 1.3
  label-button:
    fontFamily: Noto Sans JP
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.05em
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  full: 999px
spacing:
  unit: 8px
  card: 16px
  section: 64px
components:
  page:
    backgroundColor: '{colors.background}'
    textColor: '{colors.text}'
    typography: '{typography.body-md}'
  heading:
    textColor: '{colors.text}'
    typography: '{typography.headline-lg}'
  cta-triple:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.primary}'
    typography: '{typography.label-button}'
    rounded: '{rounded.md}'
    height: 90px
  band-heading:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-cta}'
    typography: '{typography.headline-md}'
    height: 24px
  section-title:
    textColor: '{colors.primary}'
    typography: '{typography.headline-lg}'
    height: 40px
  check-list:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-cta}'
    typography: '{typography.headline-sm}'
    rounded: '{rounded.sm}'
    height: 44px
  point-card:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text}'
    typography: '{typography.headline-sm}'
    rounded: '{rounded.md}'
    height: 160px
  framed-box:
    backgroundColor: '{colors.background}'
    textColor: '{colors.text}'
    typography: '{typography.body-md}'
    height: 160px
  faq-item:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text}'
    typography: '{typography.headline-sm}'
    rounded: '{rounded.sm}'
    height: 44px
  step-flow:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.primary}'
    typography: '{typography.headline-sm}'
    rounded: '{rounded.md}'
    height: 250px
  button-submit:
    backgroundColor: '{colors.cta}'
    textColor: '{colors.on-cta}'
    typography: '{typography.label-button}'
    rounded: '{rounded.sm}'
    height: 44px
  brown-tab-card:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text}'
    typography: '{typography.body-md}'
    rounded: '{rounded.sm}'
    height: 110px
---

# DESIGN.md — 朱赤×ベージュ×ピンクの出張買取 LP（Warm Orange Pop Home Buyback Service LP）

AI コーディングツール（Claude Code / Cursor / v0 など）に渡して「このトンマナで LP を作る」ための設計書です。
上の YAML（トークン）が正、本文はその使い方の説明です。
**元 LP のロゴ・写真・コピー・商品名は含みません。生成する LP でも流用しないでください。**
公開されている LP の見た目を独自に分析した非公式の資料で、元 LP の運営企業・制作会社とは関係ありません。

## Overview

- **業種**: その他 ／ **雰囲気**: ポップ・元気、情報量多め・訴求型、親しみ・手作り感、力強い・インパクト
- **キーワード**: 朱赤の帯見出し・濃茶の極太文字・ベージュとピンクの交互地・スタッフの切り抜き写真・3連CTA・集中線
- **地の質感**: フラットな単色の面。ファーストビューだけ黄色の集中線を入れ、カードには薄い影をつける
- **形**: 角丸は小〜中。見出しは白い箱に傾けた文字を載せる。写真は角丸、または円形に切り抜く
- **温度感**: 暖色寄り。明るく親しみやすい

## Colors

| Token | HEX | 役割 | 面積の目安 | 値の出どころ |
|---|---|---|---|---|
| `primary` | `#FE3501` | 帯見出し・チェックリスト・ボタン | 6% | 画素の実測 |
| `background` | `#F4EEE2` | ベージュのセクション地 | 30% | 画素の実測 |
| `background-alt` | `#FFDAD1` | 淡いピンクのセクション地 | 25% | 画素の実測 |
| `surface` | `#FFFFFE` | カード・FAQ・フォーム入力欄 | 15% | 画素の実測 |
| `text` | `#492510` | 見出しの濃茶・本文 | 3% | 画素の実測 |
| `dark-section` | `#6B3420` | カード見出しの茶帯 | 1% | 推定 |
| `accent-1` | `#FEF283` | ファーストビューの黄色 | 3% | 画素の実測 |
| `line` | `#FFB8A6` | 囲み枠のサーモン線 | 1% | 推定 |
| `cta` | `#FF3601` | 送信ボタン | 0% | 画素の実測 |
| `on-cta` | `#FFFFFF` | ボタン上の文字 | 0% | 画素の主要色に補正 |
| `accent-2` | `#01A403` | LINE の緑ボタン | 0% | 画素の実測 |
| `accent-3` | `#1E8FD8` | WEB 予約の青ボタン | 0% | 推定 |
| `secondary` | `#FD730C` | 電話のオレンジボタン | 0% | 画素の実測 |
| `text-muted` | `#C9B59F` | 会社情報の罫線 | 0% | 画素の主要色に補正 |
| `primary-accessible` | `#E22F01` | AA を満たす補正値（計算） |  | 計算 |
| `cta-accessible` | `#E12F00` | AA を満たす補正値（計算） |  | 計算 |

- セクションの地はベージュと淡いピンクを交互に切り替える。
- 強調は朱赤に絞る。帯見出し・チェックリスト・番号・送信ボタンに使う。
- 大見出しは濃茶の極太文字。一部の語だけ朱赤にする。
- 問い合わせボタンは青（WEB）・緑（LINE）・オレンジ（電話）で手段ごとに塗り分ける。
- 黄色はファーストビューと、チェックアイコンなどの小さな差し色に限る。
- カードは白地に置き、ピンクまたはサーモンの太枠で囲む。
- `cta-triple` は文字 `#FE3501` × 背景 `#FFFFFE` のコントラスト比が 3.67:1 で、WCAG AA（4.5:1）に届かない（元 LP の配色）。通常サイズの文字で AA を満たすなら `primary-accessible`（`#E22F01`、4.52:1）を使う。
- `band-heading` は文字 `#FFFFFF` × 背景 `#FE3501` のコントラスト比が 3.67:1 で、WCAG AA（4.5:1）に届かない（元 LP の配色）。通常サイズの文字で AA を満たすなら `primary-accessible`（`#E22F01`、4.53:1）を使う。
- `check-list` は文字 `#FFFFFF` × 背景 `#FE3501` のコントラスト比が 3.67:1 で、WCAG AA（4.5:1）に届かない（元 LP の配色）。通常サイズの文字で AA を満たすなら `primary-accessible`（`#E22F01`、4.53:1）を使う。
- `step-flow` は文字 `#FE3501` × 背景 `#FFFFFE` のコントラスト比が 3.67:1 で、WCAG AA（4.5:1）に届かない（元 LP の配色）。通常サイズの文字で AA を満たすなら `primary-accessible`（`#E22F01`、4.52:1）を使う。
- `button-submit` は文字 `#FFFFFF` × 背景 `#FF3601` のコントラスト比が 3.63:1 で、WCAG AA（4.5:1）に届かない（元 LP の配色）。通常サイズの文字で AA を満たすなら `cta-accessible`（`#E12F00`、4.56:1）を使う。

## Typography

| Token | 用途 | 書体の分類 | 代替 Web フォント | ウェイト | サイズ（375px 幅） | 行間 | 字間 |
|---|---|---|---|---|---|---|---|
| `display` | ファーストビュー・セクションの大見出し | 装飾・ディスプレイ | Dela Gothic One | 900 | 40px | 1.2 | 0.0em |
| `headline-lg` | セクション見出し（左右に線つき） | ゴシック | Noto Sans JP | 900 | 24px | 1.4 | 0.05em |
| `headline-md` | 朱赤の帯見出し | ゴシック | Noto Sans JP | 700 | 17px | 1.4 | 0.02em |
| `headline-sm` | カードの見出し・FAQ の質問 | ゴシック | Noto Sans JP | 700 | 15px | 1.5 | 0.0em |
| `body-md` | 本文・説明 | ゴシック | Noto Sans JP | 500 | 13px | 1.7 | 0.0em |
| `note` | 注釈・営業時間・コピーライト | ゴシック | Noto Sans JP | 500 | 10px | 1.5 | 0.0em |
| `accent` | 価格・数字の強調 | ゴシック | Noto Sans JP | 900 | 20px | 1.3 | 0.0em |
| `label-button` | ボタンの文字 | ゴシック | Noto Sans JP | 700 | 15px | 1.3 | 0.05em |

- 大見出しは極太ゴシックで、白い箱の上に少し傾けて載せる。
- 見出しは濃茶を基本にし、一部の語を朱赤にする。
- 見出しの文字サイズは混ぜてリズムをつける（キーワードを大きく、助詞を小さく）。
- 本文は 13px 前後の太めのゴシックで、行間は広めにとる。
- 全体を太めのウェイトで組み、細字は使わない。
- 書体は画像からの推定で、フォント名は近い印象の Web フォントの提案。サイズは 375px 幅に換算した目安。

## Layout

- **カラム**: SP は 1 カラム。カードは 2 列、アイコンカードは 2〜4 列
- **本文ブロックの幅**: 画面幅の約 90%
- **余白**: セクション間 64px、基本単位 8px、カード内 16px（375px 幅換算）
- セクションごとに地の色を変えて全幅で区切る。
- 見出しは中央揃え。帯見出しは横幅いっぱいに近い朱赤の帯にする。
- 3連CTAボックスを複数のセクションの末尾に繰り返し置く。
- ポイントカードは番号つきで 2 列のグリッドに並べる。
- フォームは 1 カラムで、ラベルを入力欄の上に置く。

## Elevation & Depth

- カードと CTA ボックスには薄い影（0 2px 6px rgba(0,0,0,.1)）をつける。
- 囲み枠は影をつけず、サーモンの太線で区切る。
- ボタンは薄い影だけで、立体感は控えめにする。

## Shapes

- **角丸**: 小 4px ／ 中 8px ／ 大 12px。ボタンは角丸の長方形。
- **写真の切り抜き**: 写真は角丸の長方形、または円形。人物は切り抜きでスタッフを配置する
- **セクション境界**: 直線で全幅の地の色を切り替える
- ボタンは角丸 4px 前後の長方形にする。
- FAQ は白い角丸カードにし、右端に開閉の矢印を置く。
- 番号は朱赤の円、または角に置く四角いバッジにする。
- チェックリストは朱赤の角丸帯にし、左に黄色のチェックを置く。

## Components

- **3連問い合わせボックス**（`cta-triple`）: 白い枠の中に斜線つきの見出しを置き、その下に青・緑・オレンジのボタンを 3 つ並べる
- **朱赤の帯見出し**（`band-heading`）: 横長の朱赤の帯に白い太字を載せ、補足コピーを入れる
- **線つきのセクション見出し**（`section-title`）: 朱赤の文字の左右に細線を引き、小さな矢印アイコンを添える
- **チェック帯リスト**（`check-list`）: 朱赤の角丸帯に黄色のチェックと白い文字を並べる
- **番号つきポイントカード**（`point-card`）: 写真の左上に朱赤の番号バッジを置き、下に朱赤の見出しと説明を入れる白カード
- **サーモン枠の囲み**（`framed-box`）: 太いサーモン枠の中に見出し・本文・写真を左右に並べる
- **FAQアコーディオン**（`faq-item`）: 白いカードに吹き出しアイコンと質問を並べ、右端に矢印を置く
- **縦線つきステップ**（`step-flow`）: 朱赤の丸数字を縦線でつなぎ、見出しと説明を並べる
- **送信ボタン**（`button-submit`）: 朱赤の幅広ボタンに白い太字を載せる
- **茶色見出しの説明カード**（`brown-tab-card`）: 上部に茶色の帯見出しを置き、下にアイコンと本文を並べる

## Do's and Don'ts

**Do**
- 地の色はベージュとピンクを交互に使う。
- 問い合わせボックスは 2〜3 セクションごとに繰り返す。
- 見出しの横に作業着姿のスタッフの切り抜き写真を添える。
- 数字・無料・即日などのキーワードは朱赤の極太文字にする。
- 対象品はフラットなイラストアイコンでわかりやすく示す。

**Don't**
- 寒色の地や黒地のセクションを作らない。
- 細い明朝体や繊細なフォントを使わない。
- 朱赤以外の強調色を増やさない（CTA の色分けは例外）。
- 余白を広くとりすぎて情報を薄めない。
- 写真を角丸なしで全面に裁ち落として並べない。

## Page Structure

LP 独自の章。上から順に、カッコ内が各セクションの役割。

1. **ファーストビュー**（何でも買い取ることと無料の出張査定を一目で伝える）: 黄色の集中線の地にスタッフ写真と極太の大見出しを置き、下に特典バッジを 3 つ並べ、朱赤の帯で締める
2. **価格比較**（他社より高く買い取ることを示す）: 円形の写真・他社価格・差額の枠・朱赤の買取価格を 3 列のスライダーで見せる
3. **CTA**（問い合わせへ誘導する）: 3連ボタンボックスを置く
4. **理由**（何でも買い取れる理由を説明する）: 傾けた見出しを置き、写真 2 枚と朱赤のチェック帯 3 本を並べる
5. **お客様の声**（安心感を伝える）: 写真と本文を並べた横長カードを 2 枚置き、続けてサーモン枠の囲みで女性スタッフを紹介する
6. **買取品目**（対象品の幅広さを示す）: 円形の写真を 4 つ並べ、囲みの中に家財のイラストと品目の羅列を入れる
7. **大型品の対応**（大きなものも運べることを伝える）: トラックの写真と、品目アイコンのカードを 3 枚並べ、囲みで補足する
8. **5つのポイント**（サービスの強みを並べる）: 番号つきの写真カードを 2 列のグリッドに並べる
9. **高額査定保証**（高く買い取れる根拠を示す）: 帯見出しの下にチェックリストを置き、茶色見出しのカードを 2 枚並べる
10. **関連サービス**（ほかの依頼も受けられることを伝える）: 朱赤の見出しつきイラストカードを 4 列に並べる
11. **利用事例**（実績を見せる）: ビフォーアフターの写真、条件バッジ、お客様の声の吹き出しを並べる
12. **査定の流れ**（手順を伝える）: 白いカードの中に丸数字を縦線でつないだ 4 ステップを置く
13. **会社情報とよくある質問**（信頼を補い、不安を解消する）: 罫線の表とスタッフ挨拶カードを置き、続けて FAQ アコーディオンを並べる
14. **問い合わせフォーム**（申し込みを受け付ける）: ベージュの地に 1 カラムの入力欄と朱赤の送信ボタンを置き、白地のフッターで終える

## Imagery

- 紺の作業着を着たスタッフが笑顔でポーズをとった切り抜き写真を使う。
- 作業風景は明るい自然光で撮り、角丸または円形にトリミングする。
- 家財や車はフリー素材風のフラットなイラストで描く。
- ファーストビューには黄色の放射状の集中線を入れる。
- 人物の背後に朱赤の手書き風の斜線を添えて勢いを出す。
- 元 LP の写真・イラストは使わない。自社で撮影するか、上の条件で生成・素材を選ぶ。

## Responsive Behavior

- 元 LP は PC 版のみ。中央に約 400px 相当のコンテンツ幅で置かれている。
- SP では 3連CTAボタンを横並びのまま小さくするか、縦に積む。
- 4 列のアイコンカードは SP では 2 列にする。
- 価格比較は SP では 1〜2 枚ずつのスライダーにする。
- SP では電話・LINE ボタンを画面下に固定して置くことを推奨する。

## Agent Prompt Guide

```text
この DESIGN.md に従って、[商品名] の LP を HTML/CSS で作ってください。
- 対象: [ターゲット]、目的: [EC 購入 / 資料請求 など]
- セクション構成は Page Structure の順に、内容は [自社の情報] に置き換える
- 色・書体・角丸・余白は YAML のトークンだけを使う（CSS 変数に展開してよい）
- 写真はプレースホルダーにし、元 LP のロゴ・写真・コピーは使わない
- まず SP（375px）で組み、Responsive Behavior に沿って PC に広げる
```

Claude Code で使う場合は、プロジェクト直下に置き、CLAUDE.md に `@DESIGN.md` と 1 行書くと起動時に読み込まれる。

## Provenance

- **ID**: `xd-e513164e`（元 LP の URL から採番）
- **元 LP**: https://kaitori-value.com/03shinjuku/
- **解析に使った画像**: PC（PC版）
- **確度**: 色 高（9/14 色を画素から実測）、書体 中、余白 中
- **生成**: 2026-10-11、claude-opus-5-5、書式 xecin-lp-design-md 0.3（DESIGN.md 仕様 alpha 準拠）
- **掲載の削除**: 元 LP の権利者（運営企業・制作会社）の方は、掲載削除を希望される場合、削除依頼ページ（https://designmark.jp/takedown/）からご連絡ください。
