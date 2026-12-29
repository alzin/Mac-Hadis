import React from "react";
import type { Metadata } from "next";

import { Index as KaitaiKatazukeC } from "@/components/pages/kaitai-katazuke-c/index";
import { baseUrl } from "@/utils/baseUrl";

const title = "解体・片付け業者様向け｜鉄屑か売れるか、LINEで即日査定";
const description =
  "解体・遺品整理・不用品回収の現場で出た機械が、鉄屑か売れるかわからないときはLINEで写真を送るだけ。売れるかどうかと概算の金額をお伝えします。動かない・壊れている機械もご相談ください。出張費・査定料0円。";
const ogImage = "https://mac-hadis.s3.ap-northeast-1.amazonaws.com/main-ogp.jpg";

// The version the client chose. Kept out of search and the sitemap, with the canonical still on
// version A, until the public URL is decided (og:url is left out for the same reason).
export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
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
  alternates: { canonical: `${baseUrl}/kaitai-katazuke` },
  robots: { index: false, follow: false },
};

const Page: React.FC = () => <KaitaiKatazukeC />;

export default Page;
