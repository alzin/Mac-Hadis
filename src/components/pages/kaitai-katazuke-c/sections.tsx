import Image from "next/image";
import {
  AlertTriangle,
  Banknote,
  Camera,
  Check,
  Clock,
  HardHat,
  Handshake,
  Home,
  PackageOpen,
  Building2,
  Truck,
  Wrench,
  XCircle,
} from "lucide-react";

import { KK_IMAGES } from "../kaitai-katazuke/constants";
import { KK_FACTS } from "../kaitai-katazuke/facts";
import { Reveal } from "../kaitai-katazuke/motion";
import { PhotoGuide } from "../kaitai-katazuke/components/PhotoGuide";
import {
  BandHeading,
  CtaBox,
  KP_CTA_IDS,
  KP_IMAGES,
  SectionTitle,
  TripleButtons,
  phrase,
} from "./parts";

const wrap = "mx-auto max-w-5xl px-4 md:px-6";

/* ───────── 1. First view ───────── */
const BADGES = [
  { icon: Camera, top: "LINEの写真で", big: "すぐ概算" },
  {
    icon: Truck,
    top: "ユニック車で",
    big: (
      <>
        <span className="inline-block">現場から</span>
        <span className="inline-block">引取</span>
      </>
    ),
  },
  { icon: Wrench, top: "古い・故障", big: "でもOK" },
];

export const Hero = ({ display }: { display: string }) => (
  <section
    aria-label="解体・片付け業者様向け 出張買取"
    className="relative overflow-hidden bg-kk-black"
  >
    {/* Sunburst (集中線) */}
    <div
      aria-hidden
      className="absolute left-1/2 top-[40%] h-[260vmax] w-[260vmax] -translate-x-1/2 -translate-y-1/2 bg-[repeating-conic-gradient(from_0deg,rgba(255,117,0,0.16)_0deg_5deg,transparent_5deg_12deg)]"
    />
    <div
      className={`${wrap} relative grid items-end gap-2 pt-6 lg:grid-cols-[1.25fr_1fr] md:pt-10`}
    >
      <div className="pb-6 md:pb-12">
        <p className="mb-4 inline-flex items-center gap-2 rounded bg-kk-orange px-3 py-1 text-sm font-bold text-kk-ink md:text-base">
          <HardHat className="h-4 w-4 text-kk-ink" aria-hidden />
          解体・片付け業者様向け 機械買取
        </p>
        <p
          data-jp
          className="relative mb-3 inline-block rounded-2xl bg-[#06C755] px-4 py-2 text-sm font-black text-white shadow min-[360px]:text-base md:px-5 md:text-xl"
        >
          現場の機械、
          <wbr />
          処分費を払って
          <wbr />
          捨てていませんか？
          <span
            aria-hidden
            className="absolute -bottom-2 left-10 h-4 w-4 rotate-45 bg-[#06C755]"
          />
        </p>
        {/* Phones: headline and lead sit in the left ~64%, with the staff cut-out standing beside them
            on the badges, so he is in the first screen. Tablet and desktop keep the photo column below. */}
        <div className="relative max-md:min-h-[calc((100vw-2rem)*0.66)] max-md:pr-[32%]">
          <h1 className={`${display} mb-4 text-white`}>
            <span className="mr-2 inline-block -rotate-3 rounded bg-kk-orange whitespace-nowrap px-2 py-1 text-[1.35rem] leading-none min-[360px]:px-3 min-[360px]:text-[1.6rem] min-[400px]:text-[1.75rem] text-kk-ink motion-safe:animate-wobble md:px-3 md:text-[2.8rem]">
              ちょっと待った!
            </span>
            <span className="block pt-3 whitespace-nowrap text-[1.4rem] leading-[1.2] min-[360px]:text-[1.7rem] min-[400px]:text-[1.85rem] md:whitespace-normal md:text-[3.6rem] md:leading-[1.15]">
              現場の処分費、
              <br />
              <span className="text-kk-orange">利益</span>に変えます!!
            </span>
          </h1>
          <p
            className={`mb-5 text-sm font-black text-white min-[360px]:text-[15px] md:text-xl ${phrase}`}
          >
            解体・遺品整理・不用品回収の現場で出た
            <br className="hidden md:block" />
            コンプレッサー・発電機・溶接機・旋盤・小型重機を買い取ります。
          </p>
          <div className="absolute -right-2 bottom-0 aspect-[488/893] w-[36%] md:hidden">
            <Image
              src={KP_IMAGES.staff}
              alt="作業着姿で、スマートフォンを手に笑顔で親指を立てるスタッフ（イメージ）"
              fill
              priority
              sizes="36vw"
              className="object-contain object-bottom drop-shadow-[0_6px_10px_rgba(0,0,0,0.25)]"
            />
            {/* Below the phone (85–98% across, 23–34% down), tail pointing up at it; clear of his face */}
            <p className="absolute right-0 top-[37%] whitespace-nowrap rounded-xl bg-[#1c1c1c] px-2 py-1 text-[11px] font-black text-[#06C755] shadow-md">
              写真を送るだけ！
              <span
                aria-hidden
                className="absolute -top-1 right-4 h-2.5 w-2.5 rotate-45 bg-[#1c1c1c]"
              />
            </p>
          </div>
        </div>
        <ul className="grid grid-cols-3 gap-2 md:gap-3">
          {BADGES.map(({ icon: Icon, top, big }) => (
            <li
              key={top}
              className="flex flex-col items-center rounded-lg border-[3px] border-kk-orange bg-[#1c1c1c] px-1 py-2.5 text-center shadow-[0_3px_0_#FF7500] md:py-3"
            >
              <span className="mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-kk-orange text-kk-ink md:h-11 md:w-11">
                <Icon className="h-5 w-5 md:h-6 md:w-6" aria-hidden />
              </span>
              <span
                data-jp
                className="text-[11px] font-bold text-white md:text-sm"
              >
                {top}
              </span>
              <span
                data-jp
                className="text-sm font-black leading-tight text-kk-orange min-[360px]:text-base md:text-2xl"
              >
                {big}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative mx-auto -mb-1 hidden aspect-[488/893] h-[520px] md:block">
        <Image
          src={KP_IMAGES.staff}
          alt="作業着姿で、スマートフォンを手に笑顔で親指を立てるスタッフ（イメージ）"
          fill
          priority
          sizes="284px"
          className="object-contain object-bottom drop-shadow-[0_6px_10px_rgba(0,0,0,0.25)]"
        />
        {/* Ties the phone in his hand to the offer. The box matches the photo's aspect ratio, so these
            percentages track the photo: his face ends at ~68% across, the phone sits at ~85–98% across
            and ~23–34% down. The bubble starts right of the face and sits just above the phone. */}
        <p className="absolute left-[72%] top-[13%] whitespace-nowrap rounded-2xl bg-[#1c1c1c] px-3 py-1.5 font-black text-[#06C755] shadow-md md:top-[12%] md:px-4 md:py-2 md:text-base">
          写真を送るだけ！
          <span
            aria-hidden
            className="absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-[#1c1c1c] md:left-4"
          />
        </p>
      </div>
    </div>
    <BandHeading>
      <span className="inline-block">捨てる前に、</span>
      <span className="inline-block">現場から写真を1枚</span>
      <span className="inline-block">送ってください！</span>
    </BandHeading>
    <div className="relative bg-kk-black py-8">
      <div className={wrap}>
        <TripleButtons id={KP_CTA_IDS.hero} />
      </div>
    </div>
  </section>
);

/* ───────── 2. Problems (same as A) ───────── */
const PROBLEMS = [
  "残置物の中に重たい機械があり、処分費がかさむ",
  "古い機械に値段がつくのか、自分では判断できない",
  "自社のトラックや人手では、積み込みができない",
  "工期が決まっていて、早く引き取ってほしい",
  "機械ごとに引取先を探して、電話をかけるのが手間",
];

export const Problems = ({ display }: { display: string }) => (
  <section className="bg-kk-charcoal py-14">
    <div className={wrap}>
      <h2 className={`${display} mb-8 text-center text-white`}>
        <span className="inline-block -rotate-3 rounded bg-kk-orange px-3 py-1 text-lg text-kk-ink md:text-2xl">
          解体・片付けの現場で
        </span>
        <span className="mt-3 block text-[1.8rem] leading-snug md:px-3 md:text-[2.8rem]">
          <span className="inline-block">
            こんな<span className="text-kk-orange">お悩み</span>
          </span>
          <span className="inline-block">ありませんか？</span>
        </span>
      </h2>
      <ul className="mx-auto max-w-3xl space-y-2.5">
        {PROBLEMS.map((p, i) => (
          <Reveal
            as="li"
            key={p}
            delay={i * 90}
            className="flex items-start gap-3 rounded bg-[#1c1c1c] px-4 py-3.5 text-[15px] font-bold text-white shadow-[0_2px_6px_rgba(0,0,0,0.08)] md:text-base"
          >
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-kk-orange"
              aria-hidden
            />
            <span className={phrase}>{p}</span>
          </Reveal>
        ))}
      </ul>
      <p
        className={`mt-6 text-center text-lg font-black text-white md:text-2xl ${phrase}`}
      >
        その機械、
        <span className="text-kk-orange">ハディズにそのまま売ってください！</span>
        <br />
        査定から積み込み、引き取りまで当社で行います。
      </p>
    </div>
  </section>
);

/* ───────── 3. Dispose vs sell, per job site ───────── */
const ROWS = [
  { k: "かかるお金", dispose: "運搬費・処分費", sell: "出張費・査定料 0円" },
  {
    k: "積み込み",
    dispose: "自社で人と車両を手配",
    sell: "当社スタッフがユニック車で",
  },
  {
    k: "機械の行き先",
    dispose: "スクラップ・廃棄",
    sell: "中古機械として次の現場へ",
  },
  { k: "手元に残るもの", dispose: "処分費の請求書", sell: "買取代金" },
];

export const Compare = () => (
  <section className="bg-kk-black py-14">
    <div className={wrap}>
      <SectionTitle en="COMPARE">
        <span className="inline-block">
          処分すると<span className="text-kk-orange">マイナス</span>、
        </span>
        <span className="inline-block">
          売ると<span className="text-kk-orange">プラス</span>
        </span>
      </SectionTitle>
      <p
        className={`-mt-4 mb-6 text-center text-[15px] font-bold text-white ${phrase}`}
      >
        同じ1台の機械でも、出し方ひとつで現場の収支が逆になります。
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="overflow-hidden rounded-lg bg-[#1c1c1c] shadow-[0_2px_6px_rgba(0,0,0,0.1)]">
          <p className="flex items-center justify-center gap-2 bg-[#555555] py-2.5 font-black text-white">
            <XCircle className="h-5 w-5" aria-hidden />
            処分する場合
          </p>
          <dl className="divide-y divide-white/10 px-4">
            {ROWS.map((r) => (
              <div
                key={r.k}
                className="grid grid-cols-[7.5rem_1fr] gap-2 py-3 text-[15px]"
              >
                <dt className="font-bold text-kk-muted">{r.k}</dt>
                <dd className="text-white/80">{r.dispose}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="overflow-hidden rounded-lg border-4 border-kk-orange bg-[#1c1c1c] shadow-[0_2px_6px_rgba(0,0,0,0.1)]">
          <p className="flex items-center justify-center gap-2 bg-kk-orange py-2 font-black text-kk-ink">
            <Banknote className="h-5 w-5" aria-hidden />
            ハディズに売る場合
          </p>
          <dl className="divide-y divide-white/10 px-4">
            {ROWS.map((r) => (
              <div
                key={r.k}
                className="grid grid-cols-[7.5rem_1fr] gap-2 py-3 text-[15px]"
              >
                <dt className="font-bold text-white">{r.k}</dt>
                <dd data-jp className="font-black text-kk-orange">
                  {r.sell}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-kk-muted">
        ※
        買取金額は機種・状態・数量により異なります。値段がつかない場合もはっきりお伝えします。
      </p>
      <div className="mt-8">
        <CtaBox />
      </div>
    </div>
  </section>
);

/* ───────── 3. Why we can buy old machines ───────── */
const WHY = [
  "中古機械を専門に扱っているから、古い機械にも値段をつけられる",
  "ユニック車を持っているから、重い機械もそのまま運び出せる",
  "創業25年以上、さまざまな業種の機械を見てきた経験がある",
];

export const Why = ({ display }: { display: string }) => (
  <section className="bg-kk-black py-14">
    <div className={wrap}>
      <h2 className={`${display} mb-8 text-center text-white`}>
        <span className="inline-block -rotate-3 rounded bg-kk-orange px-3 py-1 text-xl text-kk-ink md:text-3xl">
          なぜ、
        </span>
        <span className="ml-1 inline-block rounded bg-[#1c1c1c] px-3 py-1 text-[1.9rem] shadow md:text-[3rem]">
          <span className="text-kk-orange">現場の機械</span>を
        </span>
        <span className="mt-2 block text-[1.9rem] md:text-[3rem]">
          買い取れるの？
        </span>
      </h2>
      <div className="grid items-center gap-6 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image
            src={KK_IMAGES.clearing}
            alt="片付け現場に残された旋盤を、買取査定のために確認するスタッフ"
            fill
            sizes="(max-width: 768px) 92vw, 480px"
            className="object-cover"
          />
        </div>
        <ul className="space-y-3">
          {WHY.map((w, i) => (
            <Reveal
              as="li"
              key={w}
              delay={i * 120}
              className="flex items-start gap-3 rounded bg-kk-orange px-4 py-3 text-[15px] font-bold leading-relaxed text-kk-ink md:text-base"
            >
              <Check
                className="mt-0.5 h-5 w-5 shrink-0 text-kk-ink"
                strokeWidth={4}
                aria-hidden
              />
              <span className={phrase}>{w}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

/* ───────── 4. Items (illustrated icons + list) ───────── */
const ICONS = [
  { label: "コンプレッサー", slug: "compressor" },
  { label: "発電機", slug: "generator" },
  { label: "溶接機", slug: "welder" },
  { label: "ミニショベル", slug: "mini-excavator" },
  { label: "フォークリフト", slug: "forklift" },
  { label: "旋盤", slug: "lathe" },
  { label: "電動工具", slug: "power-tools" },
  { label: "チェーンブロック", slug: "chain-block" },
];
const MORE =
  "バンドソー・ボール盤・フライス盤・プレス機・高圧洗浄機・エンジンカッター・測定器・木工機械・エアツール など";

export const Items = () => (
  <section
    id="kk-items"
    className="scroll-mt-16 bg-kk-charcoal py-14 lg:scroll-mt-20"
  >
    <div className={wrap}>
      <SectionTitle en="ITEMS">
        <span className="inline-block">解体・片付けの現場で</span>
        <span className="inline-block">買い取る機械</span>
      </SectionTitle>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {ICONS.map(({ label, slug }, i) => (
          <Reveal
            as="li"
            key={slug}
            delay={(i % 4) * 90}
            className="rounded-lg bg-[#1c1c1c] p-3 text-center shadow-[0_2px_6px_rgba(0,0,0,0.1)]"
          >
            <div className="relative mx-auto aspect-square w-full max-w-[150px] transition duration-300 hover:-translate-y-1 hover:rotate-2">
              <Image
                src={KP_IMAGES.icon(slug)}
                alt={`中古${label}のイラスト`}
                fill
                sizes="150px"
                className="object-contain"
              />
            </div>
            <p className="mt-1 text-sm font-black text-white md:text-base">
              {label}
            </p>
          </Reveal>
        ))}
      </ul>
      <div className="mt-5 rounded-lg border-4 border-kk-orange/50 bg-[#1c1c1c] p-5">
        <p className="mb-1 font-black text-kk-orange">その他にも、色々OK！</p>
        <p className={`text-sm leading-relaxed text-white ${phrase}`}>
          {MORE}
        </p>
      </div>
    </div>
  </section>
);

/* ───────── 5. Heavy machines ───────── */
export const Heavy = ({ display }: { display: string }) => (
  <section className="bg-kk-black py-14">
    <div className={wrap}>
      <h2
        className={`${display} mb-6 text-center text-[1.5rem] min-[360px]:text-[1.7rem] leading-snug text-white md:text-[2.6rem]`}
      >
        <span className="inline-block">
          <span className="text-kk-orange">重い機械</span>が
        </span>
        <span className="inline-block">あっても安心！</span>
      </h2>
      <div className="grid items-center gap-6 md:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
          <Image
            src={KP_IMAGES.truck}
            alt="解体現場から買い取った重い機械を、ユニック車で積み込むスタッフ"
            fill
            sizes="(max-width: 768px) 92vw, 520px"
            className="object-cover"
          />
        </div>
        <div className="rounded-lg border-4 border-kk-orange/50 bg-[#1c1c1c] p-5">
          <p
            className={`mb-3 text-lg font-black text-white md:text-xl ${phrase}`}
          >
            ユニック車でお伺いし、
            <span className="text-kk-orange">積み込みまで当社スタッフ</span>
            が行います。
          </p>
          <ul className="space-y-1.5 text-[15px] text-white">
            {[
              "大型・重量のある機械もご相談ください",
              "搬出経路が狭い・段差がある現場も",
              "2階に置かれた機械もまずはご相談を",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-kk-orange"
                  strokeWidth={4}
                  aria-hidden
                />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-8">
        <CtaBox lead="「重い機械がある」" />
      </div>
    </div>
  </section>
);

/* ───────── 6. Five points ───────── */
const POINTS = [
  {
    icon: Camera,
    t: "写真を送るだけで、すぐ概算",
    d: "全体・銘板・置き場所の写真をLINEで。現場を離れずに、買い取れるかどうかと金額の目安がわかります。",
  },
  {
    icon: Truck,
    t: "重い機械も、ユニック車で引き取り",
    d: "積み込みは当社スタッフが行います。搬出経路が狭い、2階にあるなどの現場もご相談ください。",
  },
  {
    icon: Clock,
    t: "工期に合わせて、最短翌日",
    d: "解体の段取りや工期に合わせて、お伺いする日時を調整します。",
  },
  {
    icon: Wrench,
    t: "古い・動かない機械も査定",
    d: "年式が古い、サビがある、動作確認できない機械も、機種によっては買取できます。",
  },
  {
    icon: Handshake,
    t: "現場が出るたびに、何度でも",
    d: "解体や片付けの仕事が入るたびに、写真を送ってください。1台でも、まとめてでも伺います。続けてご依頼いただく業者様も歓迎です。",
  },
];

export const Points = () => (
  <section
    id="kk-points"
    className="scroll-mt-16 bg-kk-charcoal py-14 lg:scroll-mt-20"
  >
    <div className={wrap}>
      <SectionTitle en="POINT">
        <span className="inline-block">業者様に選ばれる</span>
        <span className="inline-block">5つのポイント</span>
      </SectionTitle>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {POINTS.map(({ icon: Icon, t, d }, i) => (
          <Reveal
            as="li"
            key={t}
            delay={(i % 2) * 120}
            className={`relative rounded-lg bg-[#1c1c1c] p-5 pt-10 shadow-[0_2px_6px_rgba(0,0,0,0.1)] sm:pl-20 sm:pt-5 ${i === 4 ? "sm:col-span-2" : ""}`}
          >
            <span className="absolute left-0 top-0 rounded-br-lg rounded-tl-lg bg-kk-orange px-2.5 py-1 font-sans text-sm font-extrabold text-kk-ink">
              0{i + 1}
            </span>
            <span className="absolute right-4 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-kk-black text-kk-orange sm:left-5 sm:right-auto sm:top-11 sm:h-11 sm:w-11">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
            <h3 className="mb-1 text-lg font-black text-kk-orange">{t}</h3>
            <p
              className={`text-sm leading-relaxed text-white md:text-[15px] ${phrase}`}
            >
              {d}
            </p>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

/* ───────── 7. Who it's for (brown-tab cards) ───────── */
const FOR = [
  {
    icon: HardHat,
    t: "解体工事業者様",
    d: "工場・倉庫・作業場に残された機械や設備",
  },
  {
    icon: Home,
    t: "遺品整理・生前整理業者様",
    d: "作業場や車庫の旋盤・溶接機・電動工具",
  },
  {
    icon: PackageOpen,
    t: "不用品回収・片付け業者様",
    d: "回収品に混ざった機械や工具",
  },
  {
    icon: Building2,
    t: "原状回復・内装解体業者様",
    d: "退去・閉鎖で出たコンプレッサーや工作機械",
  },
];

export const ForWho = () => (
  <section className="bg-kk-charcoal py-14">
    <div className={wrap}>
      <SectionTitle en="FOR">
        <span className="inline-block">こんな業者様の</span>
        <span className="inline-block">お役に立ちます</span>
      </SectionTitle>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FOR.map(({ icon: Icon, t, d }, i) => (
          <Reveal
            as="li"
            key={t}
            delay={(i % 2) * 120}
            className="overflow-hidden rounded bg-[#1c1c1c] shadow-[0_2px_6px_rgba(0,0,0,0.1)]"
          >
            <p className="bg-kk-orange px-4 py-2 font-black text-kk-ink">{t}</p>
            <div className="flex items-center gap-3 px-4 py-4">
              <Icon className="h-9 w-9 shrink-0 text-kk-orange" aria-hidden />
              <p className={`text-[15px] text-white ${phrase}`}>{d}</p>
            </div>
          </Reveal>
        ))}
      </ul>
      <div className="mt-5 rounded-lg border-4 border-dashed border-kk-orange bg-[#1c1c1c] p-5 text-center">
        <p
          className={`text-[15px] font-black leading-relaxed text-white md:text-lg ${phrase}`}
        >
          遺品整理・片付け業者様は、ご依頼主へのお見積りから
          <span className="text-kk-orange">機械の買取額を差し引いて</span>
          ご提案できます。相見積りでも選ばれやすくなります。
        </p>
      </div>
      <p className="mt-4 text-center text-[11px] text-kk-muted">
        ※
        ハディズは機械・工具の買取専門店です。家具・家電・一般ごみの回収はしていません。
      </p>
    </div>
  </section>
);

/* ───────── 8. Flow (vertical line steps) ───────── */
const STEPS = [
  {
    t: "お問い合わせ",
    d: "LINE・メール・お電話で。機械の全体と銘板の写真があるとスムーズです。",
  },
  {
    t: "概算金額のご連絡",
    d: "写真をもとに、買取できるかとおおよその金額をお伝えします。",
  },
  {
    t: "出張査定・日程調整",
    d: "工期に合わせてお伺いし、現物を確認します。出張費・査定料は無料です。",
  },
  {
    t: "引取・お支払い",
    d: "積み込みは当社スタッフが。お支払いはその場で現金です。身分証明書をご用意ください。",
  },
];

export const Flow = () => (
  <section
    id="kk-flow"
    className="scroll-mt-16 bg-kk-black py-14 lg:scroll-mt-20"
  >
    <div className={wrap}>
      <SectionTitle en="FLOW">機械買取の流れ</SectionTitle>
      <div className="mx-auto mb-6 max-w-2xl">
        <PhotoGuide />
      </div>
      <ol className="mx-auto max-w-2xl rounded-lg bg-[#1c1c1c] p-5 shadow-[0_2px_6px_rgba(0,0,0,0.1)] md:p-8">
        {STEPS.map((s, i) => (
          <Reveal
            as="li"
            key={s.t}
            delay={i * 120}
            className="relative flex gap-4 pb-6 last:pb-0"
          >
            {i < STEPS.length - 1 && (
              <span
                aria-hidden
                className="absolute left-5 top-11 h-[calc(100%-2.5rem)] w-0.5 bg-kk-orange/50"
              />
            )}
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-kk-orange font-sans text-lg font-extrabold text-kk-ink">
              {i + 1}
            </span>
            <div>
              <h3 className="text-lg font-black text-kk-orange">{s.t}</h3>
              <p
                className={`text-[15px] leading-relaxed text-white ${phrase}`}
              >
                {s.d}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

/* ───────── 9. Service summary and company (same facts as version A) ───────── */
export const Company = () => (
  <section
    id="kk-summary"
    className="scroll-mt-16 bg-kk-charcoal py-14 lg:scroll-mt-20"
  >
    <div className={wrap}>
      <SectionTitle en="SUMMARY">
        <span className="inline-block">サービス概要・</span>
        <span className="inline-block">運営会社</span>
      </SectionTitle>
      <dl className="mx-auto max-w-3xl divide-y divide-white/10 rounded-lg bg-[#1c1c1c] px-5 shadow-[0_2px_6px_rgba(0,0,0,0.1)]">
        {KK_FACTS.map((f) => (
          <div
            key={f.term}
            className="grid gap-1 py-3 text-[15px] text-white sm:grid-cols-[9.5rem_1fr] sm:gap-3"
          >
            <dt className="font-black text-kk-orange sm:text-white">
              {f.term}
            </dt>
            <dd className={phrase}>{f.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

/* ───────── 10. Final CTA ───────── */
export const FinalCta = ({ display }: { display: string }) => (
  <section
    id="kk-contact"
    className="scroll-mt-16 bg-kk-charcoal pb-24 pt-12 lg:scroll-mt-20"
  >
    <div className={wrap}>
      <h2
        className={`${display} mb-6 text-center text-[1.9rem] leading-snug text-white md:text-[3rem]`}
      >
        <span className="text-kk-orange">無料査定</span>はこちら！
      </h2>
      <div className="mx-auto max-w-3xl rounded-lg bg-[#1c1c1c] p-5 shadow-[0_2px_6px_rgba(0,0,0,0.1)] md:p-8">
        <p
          className={`mb-5 text-center text-[15px] font-bold text-white md:text-lg ${phrase}`}
        >
          「この機械に値段はつく？」「来週の解体までに引き取れる？」そんなひと言からで構いません。
        </p>
        <TripleButtons id={KP_CTA_IDS.contact} />
      </div>
    </div>
  </section>
);
