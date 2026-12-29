import PurchaseResults from "@/content/home/PurchaseResults.json";
import { KK_FACTS, KK_FAQS } from "../kaitai-katazuke/facts";

// Real photos from Hadis's own purchase reports (blog posts), not AI scenes.
export const KK_IMAGES = {
  hero: "/images/kaitai-katazuke-c/unic-truck-pickup-old-workshop.webp",
  clearing: "/images/kaitai-katazuke-c/old-house-shed-crane-lift.webp",
  photo: "/images/kaitai-katazuke-c/model-label-closeup.webp",
  check: "/images/kaitai-katazuke-c/cluttered-workshop-machine.webp",
} as const;

/** Elements that already show the phone / LINE / mail buttons. The sticky bar hides while they are on screen. */
export const KK_CTA_IDS = {
  hero: "kk-hero-cta",
  contact: "kk-contact-cta",
} as const;

/** Break Japanese text at phrase boundaries (Chrome/Edge; other browsers fall back to normal breaking). */
export const noBreak = "[word-break:auto-phrase]";

/** Diagonal section edges (DESIGN.md: セクション境界は斜めカット). */
export const cutTop = "[clip-path:polygon(0_4vw,100%_0,100%_100%,0_100%)]";
export const cutBoth = "[clip-path:polygon(0_4vw,100%_0,100%_calc(100%-4vw),0_100%)]";

/** Real purchase records from the home page, picked for what turns up on demolition and clearing jobs. */
const pick = (model: string, label: string) => {
  const item = PurchaseResults.find((r) => r.title.includes(model));
  return item ? { label, title: item.title.replace(/[★☆]/g, " ").trim(), src: encodeURI(item.imageSrc) } : null;
};

export const KK_RECORDS = [
  pick("PDS130SC", "コンプレッサー"),
  pick("SDG25S", "エンジン発電機"),
  pick("EGW150MD", "発電機兼用溶接機"),
  pick("K-008", "ミニショベル"),
  pick("FB09-3", "フォークリフト"),
  pick("TSL-DELUXE", "旋盤"),
  pick("CB18FA3", "バンドソー"),
  pick("K770", "エンジンカッター"),
  pick("PC28UU-3", "油圧ショベル"),
  pick("YD-350KR2", "半自動溶接機"),
  pick("EU39NA", "タイヤチェンジャー"),
  pick("NHEE2.8TA", "電動巻上機"),
].filter((r): r is NonNullable<typeof r> => r !== null);

/**
 * Version C's own wording for a few shared facts: every payment method is accepted, every kind of
 * machine is assessed (working or not), and the visit date follows the customer's schedule.
 * The shared FAQs say お見積もり (the word the production pages use); newer copy says 概算の金額.
 * Only this page changes; A, B and the shared facts keep their wording.
 */
const PAYMENT = "現金・お振込など、ご希望の方法でお支払いします";
const FACT_DETAIL: Record<string, (detail: string) => string> = {
  "買い取る機械": (d) => d.replace("古い機械、動かない機械も査定します", "メーカー・種類を問わず査定します。動かない・壊れている機械もご相談ください"),
  "引き取り": (d) => d.replace("最短で翌日", "日程はご都合に合わせて調整します"),
  "お支払い": () => `${PAYMENT}（身分証明書の確認が必要です）`,
  "査定の方法": (d) => d.replace("送ると概算をお伝えします", "送ると、売れるかどうかと概算の金額をお伝えします"),
};
export const KC_FACTS = KK_FACTS.map((f) => (FACT_DETAIL[f.term] ? { ...f, detail: FACT_DETAIL[f.term](f.detail) } : f));

/** Questions only this page asks, shown first. */
const KC_TOP_FAQS = [
  {
    q: "動かない・壊れている機械でも売れますか？",
    a: "売れる可能性があります。まずは写真を送ってください。売れるかどうかと概算の金額をお伝えします。",
  },
  {
    q: "写真だけで金額までわかりますか？",
    // Same terms as the home page FAQ (返品は可能ですか) and the 買取の流れ in the purchase reports.
    a: "写真をもとに、概算の金額をお伝えします。正式な買取金額は、引き取りの際に現物を確認して決まります。事前にお聞きした内容と大きな違いがない限り、お伝えした金額を減額することはありません。",
  },
];

const SHARED_FAQS = KK_FAQS.filter((f) => !f.q.startsWith("遺品整理のお見積り")).map((f) => {
  if (f.q.startsWith("お支払いは")) return { ...f, a: `${PAYMENT}。古物営業法により、身分証明書の確認が必要です。` };
  if (f.q.startsWith("古い機械や動かない機械"))
    return {
      q: "どんな機械でも買い取ってもらえますか？",
      a: "メーカーや種類、年式を問わず査定します。まずは写真をお送りください。値段がつかない場合も、はっきりお伝えします。",
    };
  if (f.q.startsWith("解体の工期に合わせて"))
    return { ...f, a: "ご希望の日程をお知らせください。工期や段取り、ご都合に合わせて柔軟に調整します。" };
  return { ...f, a: f.a.replace("概算をお出しできます", "お見積もりをお出しできます").replace("写真で概算をお伝えします", "写真でお見積もりをお伝えします") };
});

export const KC_FAQS = [...KC_TOP_FAQS, ...SHARED_FAQS];
