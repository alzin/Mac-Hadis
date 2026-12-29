import React from "react";
import type { Metadata } from "next";

import { Index as KaitaiKatazukePage } from "@/components/pages/kaitai-katazuke/index";
import { KaitaiKatazukeSchema } from "@/components/pages/kaitai-katazuke/schema";
import { BreadcrumbSchema, generateBreadcrumbs } from "@/components/seo/schemas";
import { baseUrl } from "@/utils/baseUrl";

const url = `${baseUrl}/kaitai-katazuke`;
const title = "解体・片付け業者様向け｜鉄屑か売れるか、LINEで即日査定";
const description =
  "解体・遺品整理・不用品回収の現場で出た機械が、鉄屑か売れるかわからないときはLINEで写真を送るだけ。売れるかどうかと概算の金額をお伝えします。動かない・壊れている機械もご相談ください。出張費・査定料0円。";
const ogImage = "https://mac-hadis.s3.ap-northeast-1.amazonaws.com/main-ogp.jpg";

// Kept out of search until ハディズ confirms the same-day replies the page promises (即日).
// To open it to search: drop `robots` and add the page to sitemap.ts.
export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    url,
    title: `${title} | 機械工具買取ハディズ`,
    description,
    siteName: "機械工具買取ハディズ",
    images: [{ url: ogImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | 機械工具買取ハディズ`,
    description,
    images: ogImage,
  },
  alternates: { canonical: url },
  robots: { index: false, follow: false },
};

const Page: React.FC = () => (
  <>
    <KaitaiKatazukeSchema name="解体業者・片付け業者様向け 機械買取" description={description} url={url} image={ogImage} />
    <BreadcrumbSchema items={generateBreadcrumbs.kaitaiKatazuke()} />
    <KaitaiKatazukePage />
  </>
);

export default Page;
