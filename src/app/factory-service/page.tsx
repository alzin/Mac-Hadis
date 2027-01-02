import { Index as FactoryServicePage } from "@/components/pages/factory-service/index";
import { FactoryServiceSchema, BreadcrumbSchema, generateBreadcrumbs } from '@/components/seo/schemas';
import type { Metadata } from "next";
import { baseUrl } from "@/utils/baseUrl";

// The revised version still has details marked 確認中, so only staging shows it.
// Production never sets SITE_ENV and keeps the current page.
const showDraft = process.env.FACTORY_SERVICE_DRAFT === "1"; // set in next.config.mjs

const title = showDraft
  ? "工場閉鎖の機械買取・撤去・清掃を一括対応｜工場整理・閉鎖支援サービス"
  : "工場機械買取・撤去・整理サービス";
const description = showDraft
  ? "工場の閉鎖・移転・廃業で、業者を何社も手配する必要はありません。機械の買取・撤去・清掃までハディズが一括で対応し、買取額は撤去・処分費用と相殺します。現地調査・見積もり無料。関東全域対応。"
  : "工場閉鎖・移転・廃業で不要になった機械設備の買取、撤去、解体、清掃まで一括対応。中古機械買取ならハディズにお任せください。";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${baseUrl}/factory-service`,
  },
  openGraph: {
    type: "website",
    url: `${baseUrl}/factory-service`,
    title: `${title} | ハディズ`,
    description,
    siteName: "機械工具買取ハディズ",
    images: [{ url: "https://mac-hadis.s3.ap-northeast-1.amazonaws.com/main-ogp.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ハディズ`,
    description,
    images: "https://mac-hadis.s3.ap-northeast-1.amazonaws.com/main-ogp.jpg",
  },
};

const FactoryService = async () => {
  const Page = process.env.FACTORY_SERVICE_DRAFT === "1"
    ? (await import("@/components/pages/factory-service-draft")).DraftIndex
    : FactoryServicePage;

  return (
    <>
      <FactoryServiceSchema />
      <BreadcrumbSchema items={generateBreadcrumbs.factoryService()} />
      <Page />
    </>
  );
};

export default FactoryService;
