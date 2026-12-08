import Image from "next/image";

import { KK_IMAGES, cutBoth, noBreak } from "../constants";
import { Reveal } from "../motion";

const POINTS = [
  {
    title: "写真を送るだけで、すぐ概算",
    body: "機械の全体、銘板（メーカー・型番）、置かれている場所の写真をLINEで送ってください。現場を離れずに、買い取れるかどうかと、おおよその金額がわかります。",
    tags: ["LINE", "メール", "電話"],
  },
  {
    title: "重い機械も、ユニック車で引き取り",
    body: "積み込みは当社スタッフが行います。搬出経路が狭い、段差がある、2階に置かれているなど、運び出しが難しい現場もまずはご相談ください。",
    tags: ["積込み対応", "搬出相談", "関東近郊"],
  },
  {
    title: "古い・動かない機械も査定します",
    body: "年式が古いもの、汚れやサビがあるもの、動作確認ができないものでも、機種によっては買取できます。取扱説明書や付属品がなくても構いません。",
    tags: ["年式不問", "故障品", "付属品なし"],
  },
  {
    title: "現場が出るたびに、何度でも",
    body: "解体や片付けの仕事が入るたびに、写真を送ってください。1台でも、まとめてでも伺います。現場ごとに続けてご依頼いただく業者様も歓迎です。",
    tags: ["1台から", "まとめて", "継続取引"],
  },
];

/** DESIGN.md「特長」: charcoal ground, orange inverted-triangle numbers alternating left and right. */
export const PointsSection = () => (
  <section id="kk-points" className={`-my-px scroll-mt-16 bg-kk-charcoal py-[calc(4vw+3.5rem)] text-white lg:scroll-mt-20 ${cutBoth}`}>
    <div className="mx-auto max-w-5xl px-5">
      <p className="mb-2 text-center font-sans text-sm font-semibold italic tracking-[0.2em] text-kk-orange">WHY HADIS</p>
      <h2 className={`mb-14 text-center text-2xl font-black italic tracking-[0.06em] md:text-[2rem] ${noBreak}`}>
        業者様にハディズが選ばれる
        <br className="sm:hidden" />
        4つのポイント
      </h2>

      <ol className="space-y-16">
        {POINTS.map((p, i) => (
          <Reveal as="li" key={p.title} className="relative">
            <div
              aria-hidden
              className={`mb-4 flex h-[78px] w-[92px] flex-col items-center bg-kk-orange pt-2 text-kk-ink [clip-path:polygon(0_0,100%_0,50%_100%)] ${
                i % 2 ? "ml-auto" : ""
              }`}
            >
              <span className="font-sans text-[11px] font-bold italic tracking-[0.15em]">POINT</span>
              <span className="font-sans text-2xl font-semibold italic leading-none">{i + 1}</span>
            </div>
            <h3
              className={`mb-4 text-center text-xl font-bold italic leading-snug tracking-[0.04em] underline decoration-1 underline-offset-8 md:text-2xl ${noBreak}`}
            >
              <span className="sr-only">ポイント{i + 1}：</span>
              {p.title}
            </h3>
            <p className={`mx-auto max-w-3xl text-[15px] font-medium leading-[1.95] text-white/90 md:text-base ${noBreak}`}>
              {p.body}
            </p>
            <ul className="mt-5 flex flex-wrap justify-center gap-2">
              {p.tags.map((t) => (
                <li key={t} className="bg-kk-black px-3 py-1 text-xs font-bold md:text-sm">
                  {t}
                </li>
              ))}
            </ul>

            {i === 0 && (
              <div className="mx-auto mt-8 max-w-xl">
                <p className="bg-kk-orange px-4 py-1.5 text-center text-xs font-bold text-kk-ink md:text-sm">
                  この3枚があれば、査定がスムーズです
                </p>
                <div className="relative aspect-[16/9] overflow-hidden border-2 border-t-0 border-kk-orange">
                  <Image
                    src={KK_IMAGES.photo}
                    alt="LINE査定用に、現場でコンプレッサーの銘板をスマートフォンで撮影する様子"
                    fill
                    sizes="(max-width: 640px) 90vw, 576px"
                    className="object-cover"
                  />
                </div>
                <ol className="grid grid-cols-3 text-center text-[11px] font-bold md:text-sm">
                  {["① 機械の全体", "② 銘板（型番）", "③ 置き場所・搬出経路"].map((s) => (
                    <li key={s} className="border border-t-0 border-white/15 bg-kk-black/50 px-1 py-2">
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);
