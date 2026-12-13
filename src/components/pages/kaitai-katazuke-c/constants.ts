import PurchaseResults from "@/content/home/PurchaseResults.json";
import { KK_FACTS, KK_FAQS } from "../kaitai-katazuke/facts";

// AI-generated (ChatGPT) scenes. The hero keeps its action on the right so the copy can sit on the left.
export const KK_IMAGES = {
  hero: "/images/kaitai-katazuke/demolition-site-machine-pickup.webp",
  clearing: "/images/kaitai-katazuke/estate-clearing-lathe-check.webp",
  photo: "/images/kaitai-katazuke/nameplate-photo-line-assessment.webp",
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
].filter((r): r is NonNullable<typeof r> => r !== null);

/**
 * Version C says every payment method is accepted, not only cash on the spot.
 * Only this page changes; A, B and the shared facts keep their wording.
 */
const PAYMENT = "現金・お振込など、ご希望の方法でお支払いします";
export const KC_FACTS = KK_FACTS.map((f) =>
  f.term === "お支払い" ? { ...f, detail: `${PAYMENT}（身分証明書の確認が必要です）` } : f,
);
export const KC_FAQS = KK_FAQS.map((f) =>
  f.q.startsWith("お支払いは") ? { ...f, a: `${PAYMENT}。古物営業法により、身分証明書の確認が必要です。` } : f,
);
