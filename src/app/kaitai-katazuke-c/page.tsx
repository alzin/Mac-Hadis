import React from "react";
import type { Metadata } from "next";

import { Index as KaitaiKatazukeC } from "@/components/pages/kaitai-katazuke-c/index";
import { baseUrl } from "@/utils/baseUrl";

// Version B's page in version A's colours, for comparison. Kept out of search and the sitemap.
export const metadata: Metadata = {
  title: "解体業者・片付け業者様向け 機械買取（C案）",
  description:
    "解体工事・遺品整理・不用品回収の現場で出た機械を出張買取。出張・査定0円、その場で現金払い、古い・動かない機械もご相談ください。",
  alternates: { canonical: `${baseUrl}/kaitai-katazuke` },
  robots: { index: false, follow: false },
};

const Page: React.FC = () => <KaitaiKatazukeC />;

export default Page;
