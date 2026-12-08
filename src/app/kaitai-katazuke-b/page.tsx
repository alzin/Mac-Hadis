import React from "react";
import type { Metadata } from "next";

import { Index as KaitaiKatazukeB } from "@/components/pages/kaitai-katazuke-b/index";
import { baseUrl } from "@/utils/baseUrl";

// Alternative design of /kaitai-katazuke for comparison. Kept out of search and the sitemap.
export const metadata: Metadata = {
  title: "解体業者・片付け業者様向け 機械買取（B案）",
  description:
    "解体工事・遺品整理・不用品回収の現場で出た機械を出張買取。出張・査定0円、その場で現金払い、古い・動かない機械もご相談ください。",
  alternates: { canonical: `${baseUrl}/kaitai-katazuke` },
  robots: { index: false, follow: false },
};

const Page: React.FC = () => <KaitaiKatazukeB />;

export default Page;
