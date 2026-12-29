import { cutBoth, noBreak } from "../constants";
import { PhotoGuide } from "./PhotoGuide";
import { Reveal } from "../../kaitai-katazuke/motion";

const POINTS = [
  {
    title: "写真を送るだけで、即日査定",
    body: "機械の全体、銘板（メーカー・型番）、置かれている場所の写真をLINEで送ってください。現場を離れずに、売れるかどうかと概算の金額がわかります。",
    tags: ["LINE", "メール", "電話"],
  },
  {
    title: "重い機械も、ユニック車で引き取り",
    body: "積み込みは当社スタッフが行います。搬出経路が狭い、段差がある、2階に置かれているなど、運び出しが難しい現場もまずはご相談ください。",
    tags: ["積込み対応", "搬出相談", "関東近郊"],
  },
  {
    title: "どんな機械も、まずは査定します",
    body: "メーカーや種類、年式を問わず、現場に残った機械は1台ずつ査定します。汚れやサビがあっても、取扱説明書や付属品がなくても構いません。動かない・壊れている機械でも、売れる可能性があります。",
    tags: ["メーカー不問", "年式不問", "付属品なし", "動かない・故障品"],
  },
  {
    title: "現場が出るたびに、何度でも",
    body: "解体や片付けの仕事が入るたびに、写真を送ってください。1台でも、まとめてでも伺います。現場ごとに続けてご依頼いただく業者様も歓迎です。",
    tags: ["1台から", "まとめて", "継続取引"],
  },
];

/** DESIGN.md「特長」: charcoal ground, orange inverted-triangle numbers alternating left and right. */
export const PointsSection = () => (
  <section id="kk-points" className={`-my-px scroll-mt-16 bg-kp-pink py-[calc(4vw+3.5rem)] text-kp-brown lg:scroll-mt-20 ${cutBoth}`}>
    <div className="mx-auto max-w-5xl px-5">
      <p className="mb-2 text-center font-sans text-sm font-semibold italic tracking-[0.2em] text-kp-red">WHY HADIS</p>
      <h2 className={`mb-14 text-center text-2xl font-black italic tracking-[0.06em] md:text-[2rem] ${noBreak}`}>
        <span className="inline-block">業者様に</span>
        <span className="inline-block">ハディズが選ばれる</span>
        <br className="sm:hidden" />
        <span className="inline-block">4つのポイント</span>
      </h2>

      <ol className="space-y-16">
        {POINTS.map((p, i) => (
          <Reveal as="li" key={p.title} className="relative">
            <div
              aria-hidden
              className={`mb-4 flex h-[78px] w-[92px] flex-col items-center bg-kp-red pt-2 text-white [clip-path:polygon(0_0,100%_0,50%_100%)] ${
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
            <p className={`mx-auto max-w-3xl text-[15px] font-medium leading-[1.95] text-kp-brown/90 md:text-base ${noBreak}`}>
              {p.body}
            </p>
            <ul className="mt-5 flex flex-wrap justify-center gap-2">
              {p.tags.map((t) => (
                <li key={t} className="bg-kp-beige px-3 py-1 text-xs font-bold md:text-sm">
                  {t}
                </li>
              ))}
            </ul>

            {i === 0 && (
              <div className="mx-auto mt-8 max-w-xl">
                <PhotoGuide />
              </div>
            )}
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);
