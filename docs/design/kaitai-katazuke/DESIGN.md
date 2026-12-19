---
version: alpha
name: Industrial Black Orange Comparison LP
description: 黒とチャコールを地に、鮮やかなオレンジを差し色にした産業用機器の性能比較 LP。斜めのセクション境界、逆三角形のポイント番号、イタリックの細いゴシック見出しで、工場らしいスピード感と力強さを出す。後半は白地に切り替えて結論とグラフで締める。
colors:
  primary: '#FF7500'
  background: '#010101'
  dark-section: '#343434'
  on-dark: '#FFFFFF'
  background-alt: '#FDFEFD'
  surface: '#F2F2F2'
  text-body: '#343434'
  cta: '#FD7401'
  on-cta: '#191A1D'
  accent-1: '#F40302'
  accent-2: '#FDE501'
  accent-3: '#019AFE'
  text-muted: '#555555'
  background-accessible: '#9D9D9D'
  accent-1-accessible: '#EC0302'
typography:
  display:
    fontFamily: Zen Kaku Gothic New
    fontSize: 52px
    fontWeight: 300
    lineHeight: 1.2
    letterSpacing: 0.08em
  headline-lg:
    fontFamily: Noto Sans JP
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.04em
  headline-md:
    fontFamily: Noto Sans JP
    fontSize: 28px
    fontWeight: 900
    lineHeight: 1.3
    letterSpacing: 0.2em
  accent:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: 0.05em
  body-md:
    fontFamily: Noto Sans JP
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.9
    letterSpacing: 0.02em
  note:
    fontFamily: Noto Sans JP
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.7
  label-button:
    fontFamily: Noto Sans JP
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0.02em
rounded:
  sm: 0px
  md: 0px
  lg: 0px
  full: 999px
spacing:
  unit: 8px
  card: 12px
  section: 48px
components:
  page:
    backgroundColor: '{colors.background}'
    textColor: '{colors.text-body}'
    typography: '{typography.body-md}'
  heading:
    textColor: '{colors.primary}'
    typography: '{typography.headline-lg}'
  point-triangle:
    backgroundColor: '{colors.primary}'
    typography: '{typography.accent}'
    height: 70px
  heading-underline:
    textColor: '{colors.on-dark}'
    typography: '{typography.headline-lg}'
    height: 36px
  label-bar:
    backgroundColor: '{colors.primary}'
    typography: '{typography.note}'
    height: 32px
  spec-chip:
    backgroundColor: '{colors.background}'
    textColor: '{colors.on-dark}'
    typography: '{typography.label-button}'
    height: 22px
  compare-table:
    backgroundColor: '{colors.dark-section}'
    textColor: '{colors.on-dark}'
    typography: '{typography.note}'
    height: 90px
  speed-arrow-bar:
    backgroundColor: '{colors.background-alt}'
    textColor: '{colors.text-body}'
    typography: '{typography.accent}'
    height: 50px
  badge-circle:
    backgroundColor: '{colors.accent-1}'
    textColor: '{colors.on-dark}'
    rounded: '{rounded.full}'
    height: 56px
  button-primary:
    backgroundColor: '{colors.cta}'
    textColor: '{colors.on-cta}'
    typography: '{typography.label-button}'
    height: 46px
  sticky-footer-cta:
    backgroundColor: '{colors.accent-2}'
    typography: '{typography.label-button}'
    height: 70px
---

# DESIGN.md — 黒×オレンジの斜め切替 産業機器比較 LP（Industrial Black Orange Comparison LP）

AI コーディングツール（Claude Code / Cursor / v0 など）に渡して「このトンマナで LP を作る」ための設計書です。
上の YAML（トークン）が正、本文はその使い方の説明です。
**元 LP のロゴ・写真・コピー・商品名は含みません。生成する LP でも流用しないでください。**
公開されている LP の見た目を独自に分析した非公式の資料で、元 LP の運営企業・制作会社とは関係ありません。

## Overview

- **業種**: 家電・ガジェット ／ **雰囲気**: クール・先進的、力強い・インパクト、情報量多め・訴求型
- **キーワード**: 黒地・オレンジ差し色・斜めカット・数値比較・スピード感・工業的
- **地の質感**: フラットな単色面。写真の暗いトーンが黒地になじむ
- **形**: 斜めの帯、逆三角形、白い矢印型バー、円形ズーム写真
- **温度感**: クールな黒地に暖かいオレンジが入る、硬めの印象

## Colors

| Token | HEX | 役割 | 面積の目安 | 値の出どころ |
|---|---|---|---|---|
| `primary` | `#FF7500` | ブランドの差し色・帯・ボタン | 7% | 画素の実測 |
| `background` | `#010101` | メインの黒地 | 22% | 画素の実測 |
| `dark-section` | `#343434` | ポイント解説のチャコール地 | 30% | 画素の実測 |
| `on-dark` | `#FFFFFF` | 暗い地の上の本文・見出し | 4% | 画素の主要色に補正 |
| `background-alt` | `#FDFEFD` | 結論セクションの白地 | 14% | 画素の実測 |
| `surface` | `#F2F2F2` | シェア・フッター周りの薄グレー地 | 8% | 画素の実測 |
| `text-body` | `#343434` | 白地の本文 | 2% | 画素の主要色に補正 |
| `cta` | `#FD7401` | 主 CTA ボタン | 1% | 画素の実測 |
| `on-cta` | `#191A1D` | CTA 上の文字 | 0% | 画素の主要色に補正 |
| `accent-1` | `#F40302` | 125% 等の数値強調バッジ | 0% | 画素の実測 |
| `accent-2` | `#FDE501` | 固定フッターボタンの黄色 | 2% | 画素の実測 |
| `accent-3` | `#019AFE` | 固定フッターボタンの青 | 2% | 画素の実測 |
| `text-muted` | `#555555` | フッターリンク文字 | 0% | 推定 |
| `background-accessible` | `#9D9D9D` | AA を満たす補正値（計算） |  | 計算 |
| `accent-1-accessible` | `#EC0302` | AA を満たす補正値（計算） |  | 計算 |

- 前半は黒とチャコールを交互に使い、境界は斜めにカットする
- オレンジは帯・逆三角形・ラベル・CTA に限定して使う
- 比較の対象側（推奨製品）の見出しにはオレンジ枠を付ける
- 結論は白地に切り替え、見出し下のリードはオレンジ文字＋下線
- グラフはオレンジ・水色・グレーの 3 色で内訳を色分けする
- 赤は割合・削減量の円形バッジだけに使う
- `page` は文字 `#343434` × 背景 `#010101` のコントラスト比が 1.68:1 で、WCAG AA（4.5:1）に届かない（元 LP の配色）。通常サイズの文字で AA を満たすなら `background-accessible`（`#9D9D9D`、4.59:1）を使う。
- `badge-circle` は文字 `#FFFFFF` × 背景 `#F40302` のコントラスト比が 4.32:1 で、WCAG AA（4.5:1）に届かない（元 LP の配色）。通常サイズの文字で AA を満たすなら `accent-1-accessible`（`#EC0302`、4.58:1）を使う。

## Typography

| Token | 用途 | 書体の分類 | 代替 Web フォント | ウェイト | サイズ（375px 幅） | 行間 | 字間 |
|---|---|---|---|---|---|---|---|
| `display` | FV 後の大見出し | ゴシック | Zen Kaku Gothic New | 300 | 52px | 1.2 | 0.08em |
| `headline-lg` | ポイント見出し（斜体・下線） | ゴシック | Noto Sans JP | 400 | 22px | 1.4 | 0.04em |
| `headline-md` | 結論などのセクション見出し | ゴシック | Noto Sans JP | 900 | 28px | 1.3 | 0.2em |
| `accent` | 8インチ等の大きな数値ラベル | 欧文サンセリフ | Montserrat | 500 | 28px | 1.1 | 0.05em |
| `body-md` | 解説本文 | ゴシック | Noto Sans JP | 500 | 14px | 1.9 | 0.02em |
| `note` | ※注釈 | ゴシック | Noto Sans JP | 500 | 11px | 1.7 | 0.0em |
| `label-button` | CTA 文字（斜体太字） | ゴシック | Noto Sans JP | 700 | 14px | 1.4 | 0.02em |

- 見出しは斜体にしてスピード感を出す
- 大見出しは細いウェイトで大きく、字間を広めにとる
- 本文は暗い地でも白で詰め気味に組み、長文を許容する
- 数値は欧文で大きく、単位は小さく添える
- 注釈は ※ 付きで本文より一段小さくする
- 書体は画像からの推定で、フォント名は近い印象の Web フォントの提案。サイズは 375px 幅に換算した目安。

## Layout

- **カラム**: SP は 1 カラム
- **本文ブロックの幅**: 画面幅の約 90%
- **余白**: セクション間 48px、基本単位 8px、カード内 12px（375px 幅換算）
- 本文ブロックは左右約 5% の余白で全幅に近く組む
- 各ポイントは番号→見出し→本文→注釈→図解→比較表の順
- 図解は左に断面写真、右に円形の拡大写真を重ねる
- 比較表と実物写真は横に 2 つ並べる
- セクション間は斜めの境界で区切る

## Elevation & Depth

- 影はほぼ使わずフラットにする
- 奥行きは黒とチャコールの明度差と斜め境界で出す
- 円形の拡大写真はオレンジの破線で輪郭を付ける

## Shapes

- **角丸**: 小 0px ／ 中 0px ／ 大 0px。ボタンは角丸の長方形。
- **写真の切り抜き**: 製品は切り抜き。拡大写真は円形に切り抜く
- **セクション境界**: 斜めの直線カット
- 角丸は使わず直角でまとめる
- ポイント番号はオレンジの逆三角形
- 速度比較は右端が矢印型にとがった白いバー
- 数値バッジだけは円形にする

## Components

- **ポイント番号の逆三角形**（`point-triangle`）: オレンジの逆三角形に斜体の英字ラベルと縁取りの数字。左右交互に配置する
- **斜体下線見出し**（`heading-underline`）: 中央揃えの斜体見出しに細い下線を引く
- **オレンジのラベル帯**（`label-bar`）: 図解の上に置く 2 行のオレンジ帯ラベル
- **型番＋スペックのチップ**（`spec-chip`）: 白い太字の型番の下に、黒地に白文字のスペック表示を 3 つ並べる
- **比較表**（`compare-table`）: 暗い地の小さな表。推奨製品の列見出しをオレンジ枠にする
- **矢印型の速度比較バー**（`speed-arrow-bar`）: 白いバーに製品写真と最高速度を載せ、2 本を重ねて比べる
- **赤い丸バッジ**（`badge-circle`）: 割合や削減量を白文字で入れた赤い円
- **主 CTA**（`button-primary`）: 黒地の上に置く全幅オレンジ矩形。斜体の文字と右向きの山括弧
- **固定フッターの 3 分割ボタン**（`sticky-footer-cta`）: 黄・黒・青の 3 等分ボタン。資料・デモ・事例へ誘導する

## Do's and Don'ts

**Do**
- 黒系の地とオレンジの 2 色を軸に構成する
- 比較は必ず数値・表・グラフで示す
- セクション境界は斜めカットで統一する
- 見出しは斜体にして動きを出す
- 注釈で計算条件を明記する

**Don't**
- 角丸やパステル色を使わない
- オレンジを本文の文字色に多用しない
- ポイント部分を白地にしない（白地は結論だけ）
- 影やグラデーションで装飾しすぎない
- 数値の根拠を省略しない

## Page Structure

LP 独自の章。上から順に、カッコ内が各セクションの役割。

1. **ファーストビュー**（対象業種と比較テーマを示す）: 倉庫写真の上に斜めのオレンジパネルを置き、問いかけの見出しと 2 製品の VS を配置する
2. **導入**（比較の目的と条件を説明する）: 黒地に、細く大きな見出しと白の長文を置く
3. **製品紹介**（比較対象のラインナップを示す）: オレンジ帯に製品の切り抜き、型番とスペックのチップを 3 つ並べる
4. **動画**（動作を見せる）: 機械内部の写真にオレンジの枠と再生ボタンを重ねる
5. **特長 1〜3**（容量・交換回数・速度を比較する）: チャコール地。逆三角形の番号、斜体見出し、本文、図解、比較表の順
6. **速度比較**（速度差を直感的に伝える）: 矢印型の白バー 2 本と赤い割合バッジ
7. **結論**（時間がおよそ半分になることをまとめる）: 白地。オレンジの逆三角形の下に太字見出し、オレンジの下線付きリード、本文
8. **グラフ**（合計時間の差を見せる）: 積み上げ棒グラフ、赤い丸バッジ、製品写真
9. **CTA**（製品詳細へ誘導する）: 斜めに区切った黒帯の中央に全幅のオレンジボタン
10. **シェア・フッター**（共有とサイトの導線）: 薄グレー地に SNS リンク、黒帯の地域選択、リンク群、3 色の固定ボタン

## Imagery

- 製品は真正面からのスタジオ撮影で、背景を切り抜く
- 機械内部は暗いトーンで撮り、黒地になじませる
- 部品は円形にトリミングし、オレンジの破線で囲む
- FV は作業着の女性と倉庫の背景で現場感を出す
- グラフはフラットな図形とオレンジ系の配色で描く
- 元 LP の写真・イラストは使わない。自社で撮影するか、上の条件で生成・素材を選ぶ。

## Responsive Behavior

- PC はコンテンツを中央約 60% 幅に収め、両側は黒地を延長する
- PC は本文の文字を小さくし、1 行を長く組む
- 斜めの境界は PC でも全幅で維持する
- FV は PC でも同じ構図のまま横に広げる
- 固定フッターの 3 色ボタンは PC では中央にまとめる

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

- **ID**: `xd-17de6e25`（元 LP の URL から採番）
- **元 LP**: https://www.brother.co.jp/product/labelprinter/special/lp05/index.aspx
- **解析に使った画像**: SP（スマホ版） ＋ PC（Responsive Behavior の参照）
- **確度**: 色 高（9/13 色を画素から実測）、書体 中、余白 中
- **生成**: 2026-10-11、claude-opus-5-5、書式 xecin-lp-design-md 0.3（DESIGN.md 仕様 alpha 準拠）
- **掲載の削除**: 元 LP の権利者（運営企業・制作会社）の方は、掲載削除を希望される場合、削除依頼ページ（https://designmark.jp/takedown/）からご連絡ください。
