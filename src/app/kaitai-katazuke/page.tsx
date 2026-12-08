import React from "react";
import type { Metadata } from "next";

import { Index as KaitaiKatazukePage } from "@/components/pages/kaitai-katazuke/index";
import { KaitaiKatazukeSchema } from "@/components/pages/kaitai-katazuke/schema";
import { BreadcrumbSchema, generateBreadcrumbs } from "@/components/seo/schemas";
import { baseUrl } from "@/utils/baseUrl";

const url = `${baseUrl}/kaitai-katazuke`;
const title = "解体・片付け業者様向け 機械買取（出張買取）";
const description =
  "解体工事・遺品整理・不用品回収の現場で出た機械を、処分せずに買取。LINEの写真で概算査定、関東近郊はユニック車で現場まで引き取り。出張費・査定料0円、コンプレッサー・発電機・溶接機・旋盤・小型重機など古い・動かない機械も査定します。";
const ogImage = `${baseUrl}/images/kaitai-katazuke/demolition-site-machine-pickup.webp`;

export const metadata: Metadata = {
  title,
  description,
  keywords: ["解体 機械 買取", "遺品整理 機械 買取", "不用品回収 機械 買取", "残置物 機械 買取", "出張買取 関東", "中古機械 買取"],
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    title: `${title} | ハディズ`,
    description,
    siteName: "機械工具買取ハディズ",
    images: [{ url: ogImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ハディズ`,
    description,
    images: ogImage,
  },
};

const KaitaiKatazuke: React.FC = () => (
  <>
    <KaitaiKatazukeSchema name="解体業者・片付け業者様向け 機械買取" description={description} url={url} image={ogImage} />
    <BreadcrumbSchema items={generateBreadcrumbs.kaitaiKatazuke()} />
    <KaitaiKatazukePage />
  </>
);

export default KaitaiKatazuke;
