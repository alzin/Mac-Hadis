import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export const KK_FAQS = [
  {
    q: "1台だけでも引き取りに来てもらえますか？",
    a: "はい、1台からご相談ください。機種や場所に合わせて、出張買取・持込買取など最適な方法をご案内します。",
  },
  {
    q: "古い機械や動かない機械でも買い取れますか？",
    a: "年式が古いもの、動作確認ができないものでも、機種や状態によっては買取できます。まずは写真をお送りください。値段がつかない場合も、その旨をはっきりお伝えします。",
  },
  {
    q: "解体の工期に合わせて引き取ってもらえますか？",
    a: "ご希望の日程をお知らせください。工期や段取りに合わせて調整します。出張買取は最短で翌日お伺いできます。",
  },
  {
    q: "積み込みや搬出もお願いできますか？",
    a: "はい。当社スタッフがユニック車でお伺いし、積み込みまで行います。搬出経路が狭い、2階にあるなど、難しい場所も事前にご相談ください。",
  },
  {
    q: "家具や家電、一般ごみもまとめて回収してもらえますか？",
    a: "ハディズは機械・工具の買取専門店のため、家具・家電・一般ごみの回収は行っておりません。機械と工具についてお気軽にご相談ください。",
  },
  {
    q: "対応エリアはどこですか？",
    a: "関東近郊は出張買取に対応しています。その他の地域もご相談ください。",
  },
  {
    q: "査定してもらった後に断っても大丈夫ですか？",
    a: "もちろん大丈夫です。査定・お見積りは無料ですので、金額をご確認のうえご検討ください。",
  },
];

export const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <section id="kk-faq" className="scroll-mt-16 bg-kk-surface py-16 text-kk-charcoal lg:scroll-mt-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <p className="mb-2 text-center font-sans text-sm font-semibold italic tracking-[0.2em] text-[#B85400]">FAQ</p>
        <h2 className="mb-10 text-center text-2xl font-black italic tracking-[0.06em] md:text-[2rem]">よくあるご質問</h2>
        <ul className="space-y-3">
          {KK_FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-l-4 border-kk-orange bg-white">
                <button
                  type="button"
                  id={`${base}-q${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${base}-a${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-3 px-4 py-4 text-left font-bold md:px-5"
                >
                  <span className="font-sans text-xl font-semibold italic text-kk-orange">Q</span>
                  <span className="flex-1 text-[15px] md:text-base">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 transition ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
                <div
                  id={`${base}-a${i}`}
                  role="region"
                  aria-labelledby={`${base}-q${i}`}
                  hidden={!isOpen}
                  className="px-4 pb-5 md:px-5"
                >
                  <p className="flex gap-3 text-[15px] leading-relaxed">
                    <span className="font-sans text-xl font-semibold italic text-kk-charcoal/50">A</span>
                    <span className="flex-1">{f.a}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
