import React from "react";
import type { Metadata } from "next";

import { Index as KaitaiKatazukeC } from "@/components/pages/kaitai-katazuke-c/index";
import { baseUrl } from "@/utils/baseUrl";

// Version A's content in version B's design, for comparison. Kept out of search and the sitemap.
export const metadata: Metadata = {
  title: "解体・片付け業者様向け 機械買取（C案）",
  description:
    "解体工事・遺品整理・不用品回収の現場で出た機械を、処分せずに買取。LINEの写真で概算査定、関東近郊はユニック車で現場まで引き取り。出張費・査定料0円。",
  alternates: { canonical: `${baseUrl}/kaitai-katazuke` },
  robots: { index: false, follow: false },
};

const Page: React.FC = () => <KaitaiKatazukeC />;

export default Page;
