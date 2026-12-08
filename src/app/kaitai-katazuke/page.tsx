import React from "react";
import type { Metadata } from "next";

import { Index as KaitaiKatazukePage } from "@/components/pages/kaitai-katazuke/index";
import { ServiceSchema, BreadcrumbSchema, generateBreadcrumbs } from "@/components/seo/schemas";
import { baseUrl } from "@/utils/baseUrl";

const url = `${baseUrl}/kaitai-katazuke`;
const title = "解体業者・片付け業者様向け 機械買取";
const description =
  "解体工事・遺品整理・不用品回収の現場で出た機械を、処分せずに買取。LINEの写真で概算査定、ユニック車で現場まで引き取り。コンプレッサー・発電機・溶接機・旋盤・小型重機など、古い・動かない機械もご相談ください。";
const ogImage = `${baseUrl}/images/kaitai-katazuke/hero.webp`;

export const metadata: Metadata = {
  title,
  description,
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
    <ServiceSchema
      name={title}
      description={description}
      url={url}
      image={ogImage}
      areaServed="Japan"
      serviceType="中古機械買取"
    />
    <BreadcrumbSchema items={generateBreadcrumbs.kaitaiKatazuke()} />
    <KaitaiKatazukePage />
  </>
);

export default KaitaiKatazuke;
