import Image from "next/image";
import { AlertTriangle, Banknote, Check, HardHat, Truck, Wrench, XCircle } from "lucide-react";

import { KK_IMAGES } from "../kaitai-katazuke/constants";
import { CountUp, Reveal } from "../kaitai-katazuke/motion";
import { PhotoGuide } from "../kaitai-katazuke/components/PhotoGuide";
import { KP_CTA_IDS, SectionTitle, TripleButtons, phrase } from "../kaitai-katazuke-b/parts";

export const wrap = "mx-auto max-w-5xl px-4 md:px-6";
export const card = "rounded-lg bg-white shadow-[0_2px_6px_rgba(0,0,0,0.1)]";

/** Red label stuck on a photo corner (B's badge style). */
const PhotoTag = ({ children, side = "left" }: { children: string; side?: "left" | "right" }) => (
  <span
    className={`absolute bottom-2 ${side === "left" ? "left-2" : "right-2"} rounded bg-kp-red px-2 py-0.5 text-[11px] font-black text-white shadow md:text-xs`}
  >
    {children}
  </span>
);

const ALT = {
  hero: "解体現場から買い取った中古コンプレッサーを、ユニック車で積み込む作業",
  clearing: "遺品整理・片付けの現場で、作業場の旋盤を査定するスタッフ",
  photo: "機械の銘板をスマートフォンで撮影し、LINEで写真査定に送る様子",
};

/** A's three-photo collage, as rounded, white-framed snapshots on the sunburst. */
const Collage = () => (
  <div className="relative grid h-full grid-cols-2 grid-rows-[1.35fr_1fr] gap-3">
    <div className="relative col-span-2 rotate-1 overflow-hidden rounded-xl border-4 border-white shadow-[0_6px_14px_rgba(73,37,16,0.2)]">
      <Image src={KK_IMAGES.hero} alt={ALT.hero} fill priority fetchPriority="high" sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover object-[70%_center]" />
    </div>
    <div className="relative -rotate-2 overflow-hidden rounded-xl border-4 border-white shadow-[0_6px_14px_rgba(73,37,16,0.2)]">
      <Image src={KK_IMAGES.clearing} alt={ALT.clearing} fill sizes="(max-width: 1024px) 50vw, 28vw" className="object-cover" />
      <PhotoTag>遺品整理・片付け</PhotoTag>
    </div>
    <div className="relative rotate-2 overflow-hidden rounded-xl border-4 border-white shadow-[0_6px_14px_rgba(73,37,16,0.2)]">
      <Image src={KK_IMAGES.photo} alt={ALT.photo} fill sizes="(max-width: 1024px) 50vw, 28vw" className="object-cover" />
      <PhotoTag side="right">写真1枚で査定</PhotoTag>
    </div>
  </div>
);

/** Phones: all three photos in one compact block, so they are in the first screen. */
const PhoneCollage = () => (
  <div className="mb-5 grid h-[150px] grid-cols-[1.3fr_1fr] grid-rows-2 gap-2 min-[390px]:h-[168px] md:hidden">
    <div className="relative row-span-2 overflow-hidden rounded-lg border-[3px] border-white shadow-md">
      <Image src={KK_IMAGES.hero} alt={ALT.hero} fill priority sizes="56vw" className="object-cover object-[72%_center]" />
    </div>
    <div className="relative overflow-hidden rounded-lg border-[3px] border-white shadow-md">
      <Image src={KK_IMAGES.clearing} alt={ALT.clearing} fill sizes="44vw" className="object-cover" />
      <span className="absolute bottom-1 left-1 rounded bg-kp-red px-1.5 text-[10px] font-black text-white">遺品整理・片付け</span>
    </div>
    <div className="relative overflow-hidden rounded-lg border-[3px] border-white shadow-md">
      <Image src={KK_IMAGES.photo} alt={ALT.photo} fill sizes="44vw" className="object-cover" />
      <span className="absolute bottom-1 right-1 rounded bg-kp-red px-1.5 text-[10px] font-black text-white">写真1枚で査定</span>
    </div>
  </div>
);

/* ───────── 1. First view (A's copy, B's sunburst) ───────── */
export const Hero = ({ display }: { display: string }) => (
  <section aria-label="解体・片付け業者様向け 機械買取" className="relative overflow-hidden bg-kp-yellow">
    <div
      aria-hidden
      className="absolute left-1/2 top-[40%] h-[260vmax] w-[260vmax] -translate-x-1/2 -translate-y-1/2 bg-[repeating-conic-gradient(from_0deg,rgba(255,255,255,0.55)_0deg_5deg,transparent_5deg_12deg)]"
    />
    <div className={`${wrap} relative grid gap-8 pb-4 pt-6 md:pb-10 md:pt-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:pb-14`}>
      <div>
        <h1 className="mb-4">
          <span className="mb-4 inline-flex items-center gap-2 rounded bg-kp-brown px-3 py-1 text-sm font-bold text-white md:text-base">
            <HardHat className="h-4 w-4 text-kp-yellow" aria-hidden />
            解体・片付け業者様向け 機械買取
          </span>
          <span className={`${display} block text-[1.75rem] leading-[1.3] text-kp-brown min-[360px]:text-[2rem] sm:text-[2.6rem] xl:text-[3.1rem]`}>
            <span className="inline-block">現場で出た機械、</span>
            <br />
            <span className="inline-block">処分せずに</span>
            <br className="sm:hidden" />
            <span className="mt-1 inline-block -rotate-2 rounded bg-kp-red px-2 text-white motion-safe:animate-wobble sm:ml-2">売りませんか。</span>
          </span>
        </h1>

        <p className={`mb-5 text-[15px] font-black leading-relaxed text-kp-brown sm:text-lg ${phrase}`}>
          お金を払って捨てるはずだった機械が、
          <br className="hidden sm:block" />
          ハディズの買取で
          <span className="bg-[linear-gradient(transparent_60%,#FFB8A6_60%)] text-kp-red">現場の利益</span>
          に変わります。
        </p>

        <PhoneCollage />
      </div>

      <div className="hidden md:block md:h-[440px] lg:h-[500px]">
        <Collage />
      </div>
    </div>
    {/* Buttons on a full-width beige strip under the first view, as in version B */}
    <div className="relative bg-kp-beige py-6 md:py-8">
      <div className={wrap}>
        <TripleButtons id={KP_CTA_IDS.hero} />
        <p className={`mt-4 text-center text-sm font-bold text-kp-brown/85 md:text-[15px] ${phrase}`}>
          解体工事／遺品整理・生前整理／不用品回収・片付け／原状回復の業者様へ。関東近郊は出張買取、1台から伺います。
        </p>
      </div>
    </div>
  </section>
);

/* ───────── 2. Three promises ───────── */
const BADGES = [
  { icon: Truck, top: "出張費・査定料", big: "0", unit: "円", note: "ユニック車で現場へ" },
  { icon: Banknote, top: "お支払いは", big: "その場で", unit: "現金", note: "引取当日に精算" },
  { icon: Wrench, top: "古い・動かない", big: "機械も", unit: "OK", note: "付属品なしでも査定" },
];

export const Promises = () => (
  <section aria-label="ハディズの3つのお約束" className="bg-kp-beige pb-12">
    <p data-jp className="bg-kp-red px-4 py-3 text-center text-base font-black text-white min-[360px]:text-lg md:text-2xl">
      ハディズの3つのお約束
    </p>
    <ul className={`${wrap} grid gap-3 pt-8 sm:grid-cols-3 md:gap-4`}>
      {BADGES.map(({ icon: Icon, top, big, unit, note }, i) => (
        <Reveal
          as="li"
          key={top}
          delay={i * 120}
          className="flex items-center gap-4 rounded-lg border-[3px] border-kp-red bg-white px-4 py-4 shadow-[0_3px_0_#E22F01] sm:flex-col sm:gap-1.5 sm:px-3 sm:py-6 sm:text-center"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-kp-red text-white">
            <Icon className="h-7 w-7" aria-hidden />
          </span>
          <div>
            <p className="text-sm font-bold text-kp-brown md:text-base">{top}</p>
            <p data-jp className="font-black leading-none text-kp-brown">
              <span className="inline-block text-[1.75rem] text-kp-red min-[360px]:text-[2rem] md:text-[2.4rem]">{big}</span>
              <span className="ml-1 inline-block text-xl md:text-2xl">{unit}</span>
            </p>
            <p className="mt-1.5 text-xs font-bold text-kp-brown/70 md:text-sm">{note}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  </section>
);

/* ───────── 3. Intro ───────── */
const FACTS = [
  { value: 25, unit: "年以上", label: "機械買取の実績" },
  { value: 0, unit: "円", label: "出張費・査定料" },
  { value: "最短", unit: "翌日", label: "現場へ伺います" },
];

export const Intro = ({ display }: { display: string }) => (
  <section className="bg-kp-pink py-14">
    <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
      <p className="mb-3 text-base font-black text-kp-red md:text-xl">処分費の見直しは、ここから</p>
      <h2 className={`${display} mb-8 text-[2.1rem] leading-tight text-kp-brown md:text-[3.2rem]`}>
        <span className="inline-block">「捨てる」を</span>
        <span className="inline-block">
          「<span className="text-kp-red">売る</span>」へ。
        </span>
      </h2>

      <Reveal className={`${card} mx-auto max-w-3xl space-y-4 px-5 py-6 text-left text-[15px] font-medium leading-[1.9] md:px-8 md:text-base ${phrase}`}>
        <p>
          解体や片付けの現場には、コンプレッサーや発電機、溶接機、旋盤といった機械が残されていることが少なくありません。産業廃棄物として出せば、運搬費と処分費がかかります。
        </p>
        <p>
          けれど、中古機械としてまだ値段がつくものも多くあります。ハディズは埼玉県狭山市の機械・工具の買取専門店で、25年以上この仕事を続けてきました。現場から出た機械を1台ずつ査定し、ユニック車で引き取ります。
        </p>
        <p className="font-black">
          これまで処分費を払っていた機械が、
          <span className="text-kp-red">売上の一部</span>になります。
        </p>
      </Reveal>

      <dl className="mx-auto mt-6 grid max-w-3xl grid-cols-3 gap-2 md:gap-4">
        {FACTS.map((f) => (
          <div key={f.label} className="flex flex-col-reverse rounded-lg border-4 border-kp-line bg-white px-1 py-4">
            <dt className="mt-1 text-[11px] font-bold md:text-sm">{f.label}</dt>
            <dd className="whitespace-nowrap font-sans text-2xl font-extrabold text-kp-red min-[360px]:text-3xl md:text-5xl">
              {typeof f.value === "number" ? <CountUp value={f.value} /> : f.value}
              <span className="ml-0.5 font-noto text-sm font-black text-kp-brown md:text-lg">{f.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

/* ───────── 4. Problems ───────── */
const PROBLEMS = [
  "残置物の中に重たい機械があり、処分費がかさむ",
  "古い機械に値段がつくのか、自分では判断できない",
  "自社のトラックや人手では、積み込みができない",
  "工期が決まっていて、早く引き取ってほしい",
  "機械ごとに引取先を探して、電話をかけるのが手間",
];

export const Problems = ({ display }: { display: string }) => (
  <section className="bg-kp-beige py-14">
    <div className={`${wrap} grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]`}>
      <div>
        <p className="mb-1 text-center font-sans text-xs font-extrabold tracking-[0.25em] text-kp-red lg:text-left">CHECK</p>
        <h2 className={`${display} mb-7 text-center text-kp-brown lg:text-left`}>
          <span className="inline-block -rotate-3 rounded bg-kp-red px-3 py-1 text-xl text-white md:text-2xl">現場で、</span>
          <span className="mt-3 block text-[1.8rem] leading-snug md:text-[2.5rem]">
            <span className="inline-block">こんなこと</span>
            <span className="inline-block">ありませんか？</span>
          </span>
        </h2>
        <ul className="space-y-2.5">
          {PROBLEMS.map((p, i) => (
            <Reveal
              as="li"
              key={p}
              delay={i * 90}
              className="flex items-start gap-3 rounded bg-white px-4 py-3.5 text-[15px] font-bold shadow-[0_2px_6px_rgba(0,0,0,0.08)] md:text-base"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-kp-red" aria-hidden />
              <span className={phrase}>{p}</span>
            </Reveal>
          ))}
        </ul>
        <p className={`mt-6 text-center text-lg font-black leading-relaxed md:text-xl lg:text-left ${phrase}`}>
          その機械、ハディズに
          <span className="text-kp-red">そのまま売ってください。</span>
          <br />
          査定から積み込み、引き取りまで当社で行います。
        </p>
      </div>

      <figure className="relative">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border-4 border-white shadow-[0_6px_14px_rgba(73,37,16,0.15)]">
          <Image
            src={KK_IMAGES.clearing}
            alt="片付け現場に残された旋盤の銘板を確認し、買取査定をするスタッフ"
            fill
            sizes="(max-width: 1024px) 90vw, 45vw"
            className="object-cover"
          />
        </div>
        <figcaption className="absolute -bottom-4 left-4 rounded-full bg-kp-red px-4 py-1.5 text-xs font-black text-white shadow md:text-sm">
          遺品整理・片付けの現場からも
        </figcaption>
      </figure>
    </div>
  </section>
);

/* ───────── 5. Dispose or sell ───────── */
const ROWS = [
  { label: "かかるお金", dispose: "運搬費・処分費", sell: "出張費・査定料 0円" },
  { label: "積み込み", dispose: "自社で人と車両を手配", sell: "当社スタッフがユニック車で" },
  { label: "機械の行き先", dispose: "スクラップ・廃棄", sell: "中古機械として次の現場へ" },
  { label: "手元に残るもの", dispose: "処分費の請求書", sell: "買取代金" },
];

const BARS = [
  { step: "LINEで写真を送る", w: "w-[52%]" },
  { step: "概算金額をご連絡", w: "w-[72%]" },
  { step: "最短翌日に現場で引取・お支払い", w: "w-full" },
];

export const Compare = () => (
  <section className="bg-kp-pink py-14">
    <div className="mx-auto max-w-4xl px-4 md:px-6">
      <SectionTitle en="COMPARE">機械は処分するか、売るか。</SectionTitle>
      <p className={`-mt-4 mb-7 text-center text-[15px] font-bold ${phrase}`}>
        同じ1台の機械でも、出し方ひとつで収支が逆になります。
      </p>

      <div className={`${card} grid grid-cols-[5.25rem_1fr_1fr] overflow-hidden text-[13px] md:grid-cols-[10rem_1fr_1fr] md:text-base`}>
        <div />
        <p data-jp className="flex items-center justify-center gap-1 bg-[#8a7a6c] px-2 py-3 text-center font-black text-white">
          <XCircle className="hidden h-5 w-5 sm:block" aria-hidden />
          処分する場合
        </p>
        <p data-jp className="flex items-center justify-center gap-1 bg-kp-red px-2 py-3 text-center font-black text-white">
          <Banknote className="hidden h-5 w-5 sm:block" aria-hidden />
          <span>
            <span className="inline-block">ハディズに</span>
            <span className="inline-block">売る場合</span>
          </span>
        </p>
        {ROWS.map((r, i) => (
          <div key={r.label} className="contents">
            <p className="flex items-center border-t border-kp-beige bg-kp-beige/60 px-2 py-4 font-black md:px-4">{r.label}</p>
            <p className="flex items-center justify-center border-t border-kp-beige px-2 py-4 text-center text-kp-brown/70">{r.dispose}</p>
            <p
              data-jp
              className={`flex items-center justify-center border-x-4 border-t border-kp-red border-t-kp-beige bg-[#FFF4F1] px-2 py-4 text-center font-black text-kp-red ${
                i === ROWS.length - 1 ? "border-b-4 border-b-kp-red" : ""
              }`}
            >
              {r.sell}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 space-y-3">
        <p className="mb-4 text-center text-lg font-black md:text-xl">写真を送ってから、引き取りまで</p>
        {BARS.map((b, i) => (
          <Reveal
            key={b.step}
            delay={i * 200}
            className={`${b.w} flex min-w-[15rem] items-center gap-3 rounded-l-lg bg-white py-3 pl-4 pr-10 shadow-[0_2px_6px_rgba(0,0,0,0.08)] [clip-path:polygon(0_0,calc(100%-1.75rem)_0,100%_50%,calc(100%-1.75rem)_100%,0_100%)]`}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-kp-red font-sans text-base font-extrabold text-white">
              {i + 1}
            </span>
            <span className={`text-sm font-black md:text-base ${phrase}`}>{b.step}</span>
          </Reveal>
        ))}
        <p className="pt-2 text-[11px] leading-relaxed text-kp-brown/70 md:text-xs">
          ※ 出張買取は関東近郊が対象です。機種・数量・場所により、お伺いまでの日数は変わります。
          <br />※ 査定の結果、値段がつかない機械もあります。その場合もはっきりお伝えします。
        </p>
      </div>
    </div>
  </section>
);

/* ───────── 6. Four points ───────── */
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

export const Points = () => (
  <section id="kp-points" className="scroll-mt-16 bg-kp-beige py-14 lg:scroll-mt-20">
    <div className="mx-auto max-w-4xl px-4 md:px-6">
      <SectionTitle en="WHY HADIS">
        <span className="inline-block">業者様に</span>
        <span className="inline-block">ハディズが選ばれる</span>
        <span className="inline-block">4つのポイント</span>
      </SectionTitle>
      <ol className="space-y-5">
        {POINTS.map((p, i) => (
          <Reveal as="li" key={p.title} className={`${card} relative overflow-hidden px-5 pb-6 pt-12 md:px-8 md:pt-8 md:pl-28`}>
            <span className="absolute left-0 top-0 flex flex-col items-center rounded-br-lg bg-kp-red px-3 py-1.5 text-white md:h-full md:w-20 md:justify-center md:rounded-none">
              <span className="font-sans text-[10px] font-extrabold tracking-[0.15em]">POINT</span>
              <span className="font-sans text-xl font-extrabold leading-none md:text-4xl">0{i + 1}</span>
            </span>
            <h3 className={`mb-2 text-lg font-black text-kp-red md:text-xl ${phrase}`}>
              <span className="sr-only">ポイント{i + 1}：</span>
              {p.title}
            </h3>
            <p className={`text-[15px] leading-relaxed ${phrase}`}>{p.body}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t} className="flex items-center gap-1 rounded-full bg-kp-pink px-3 py-1 text-xs font-black md:text-sm">
                  <Check className="h-3.5 w-3.5 text-kp-red" strokeWidth={4} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            {i === 0 && (
              <div className="mt-6 max-w-xl">
                <PhotoGuide tone="light" />
              </div>
            )}
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);
