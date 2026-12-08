import { noBreak } from "../constants";
import { Reveal } from "../motion";

const ROWS = [
  { label: "かかるお金", dispose: "運搬費・処分費", sell: "出張費・査定料 0円" },
  { label: "積み込み", dispose: "自社で人と車両を手配", sell: "当社スタッフがユニック車で" },
  { label: "機械の行き先", dispose: "スクラップ・廃棄", sell: "中古機械として次の現場へ" },
  { label: "手元に残るもの", dispose: "処分費の請求書", sell: "買取代金" },
];

/** DESIGN.md compare-table: dark table, the recommended column framed in orange. */
export const CompareSection = () => (
  <section className="bg-kk-black py-16 text-white lg:py-24">
    <div className="mx-auto max-w-4xl px-5">
      <p className="mb-2 text-center font-sans text-sm font-semibold italic tracking-[0.2em] text-kk-orange">COMPARE</p>
      <h2 className={`mb-3 text-center text-2xl font-black italic tracking-[0.06em] md:text-[2rem] ${noBreak}`}>
        機械は処分するか、売るか。
      </h2>
      <p className={`mb-10 text-center text-sm text-kk-muted md:text-base ${noBreak}`}>
        同じ1台の機械でも、出し方ひとつで収支が逆になります。
      </p>

      <div className="grid grid-cols-[5.5rem_1fr_1fr] text-[13px] md:grid-cols-[10rem_1fr_1fr] md:text-base">
        <div />
        <div className="bg-kk-charcoal px-2 py-3 text-center font-bold text-white/80">処分する場合</div>
        <div className="border-2 border-b-0 border-kk-orange bg-kk-orange px-2 py-3 text-center font-black italic text-kk-ink">
          ハディズに売る場合
        </div>
        {ROWS.map((r, i) => (
          <div key={r.label} className="contents">
            <div className="flex items-center border-t border-white/10 bg-kk-charcoal/60 px-2 py-4 font-bold text-white/90 md:px-4">
              {r.label}
            </div>
            <div className="flex items-center justify-center border-t border-white/10 bg-kk-charcoal/30 px-2 py-4 text-center text-kk-muted">
              {r.dispose}
            </div>
            <div
              className={`flex items-center justify-center border-x-2 border-t border-kk-orange border-t-white/10 px-2 py-4 text-center font-bold text-white ${
                i === ROWS.length - 1 ? "border-b-2 border-b-kk-orange" : ""
              }`}
            >
              {r.sell}
            </div>
          </div>
        ))}
      </div>

      {/* Arrow-shaped speed bars (DESIGN.md speed-arrow-bar) */}
      <div className="mt-14 space-y-3">
        <p className="mb-4 text-center text-lg font-bold italic md:text-xl">写真を送ってから、引き取りまで</p>
        {[
          { step: "LINEで写真を送る", w: "w-[46%]" },
          { step: "概算金額をご連絡", w: "w-[68%]" },
          { step: "最短翌日に現場で引取・お支払い", w: "w-full" },
        ].map((b, i) => (
          <Reveal
            key={b.step}
            delay={i * 200}
            className={`${b.w} flex min-w-[15rem] items-center gap-3 bg-kk-white py-3 pl-4 pr-10 text-kk-charcoal [clip-path:polygon(0_0,calc(100%-1.75rem)_0,100%_50%,calc(100%-1.75rem)_100%,0_100%)]`}
          >
            <span className="shrink-0 font-sans text-2xl font-semibold italic text-kk-orange">0{i + 1}</span>
            <span className={`text-sm font-bold md:text-base ${noBreak}`}>{b.step}</span>
          </Reveal>
        ))}
        <p className="pt-2 text-[11px] leading-relaxed text-kk-muted md:text-xs">
          ※ 出張買取は関東近郊が対象です。機種・数量・場所により、お伺いまでの日数は変わります。
          <br />※ 査定の結果、値段がつかない機械もあります。その場合もはっきりお伝えします。
        </p>
      </div>
    </div>
  </section>
);
