import { baseUrl } from "@/utils/baseUrl";

import { KC_FAQS } from "./constants";
import { KK_AREA, KK_COMPANY, KK_MACHINES } from "./facts";

/**
 * Structured data for the 解体・片付け page: a Service aimed at demolition and clearing firms, and the
 * page's FAQ. Every value here is also visible on the page (サービス概要 and よくあるご質問).
 */
export const KaitaiKatazukeSchema = ({
  url,
  name,
  description,
  image,
}: {
  url: string;
  name: string;
  description: string;
  image: string;
}) => {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    alternateName: ["解体業者向け 機械買取", "遺品整理業者向け 機械買取", "不用品回収業者向け 機械買取"],
    description,
    url,
    image,
    serviceType: "中古機械買取（出張買取）",
    category: "中古機械・工具の買取",
    provider: {
      "@type": "LocalBusiness",
      "@id": `${baseUrl}/#localbusiness`,
      name: KK_COMPANY.name,
      alternateName: "機械工具買取ハディズ",
      url: baseUrl,
      telephone: "+81-120-842-881",
      address: {
        "@type": "PostalAddress",
        streetAddress: "笹井1丁目33-5",
        addressLocality: "狭山市",
        addressRegion: "埼玉県",
        postalCode: "350-1327",
        addressCountry: "JP",
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "古物商許可",
        name: `古物商許可 ${KK_COMPANY.license}`,
        recognizedBy: { "@type": "GovernmentOrganization", name: "埼玉県公安委員会" },
      },
    },
    areaServed: KK_AREA.map((a) => ({ "@type": "AdministrativeArea", name: a })),
    audience: {
      "@type": "BusinessAudience",
      audienceType: "解体工事業者、遺品整理・生前整理業者、不用品回収・片付け業者、原状回復・内装解体業者",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "解体・片付けの現場で買い取る機械",
      itemListElement: KK_MACHINES.map((m) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Product", name: `中古${m}` },
        businessFunction: "http://purl.org/goodrelations/v1#Buy",
      })),
    },
    offers: {
      "@type": "Offer",
      name: "出張査定・写真査定",
      price: "0",
      priceCurrency: "JPY",
      description: "出張費・査定料は無料。LINEやメールの写真で概算査定、ユニック車で現場から引き取り",
    },
    availableChannel: [
      {
        "@type": "ServiceChannel",
        name: "電話",
        servicePhone: { "@type": "ContactPoint", telephone: "+81-120-842-881", contactType: "customer service", availableLanguage: "Japanese" },
      },
      { "@type": "ServiceChannel", name: "LINE 写真査定", serviceUrl: "https://line.me/R/ti/p/@kikaikaitori" },
    ],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: KC_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </>
  );
};
