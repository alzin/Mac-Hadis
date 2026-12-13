import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Building2, ChevronDown, ChevronRight, Clock, HardHat, Home, MessageCircleQuestion, PackageOpen } from "lucide-react";

import CompanyProfile from "@/content/home/CompanyProfile.json";
import { KK_RECORDS } from "../kaitai-katazuke/constants";
import { KK_FACTS, KK_FAQS } from "../kaitai-katazuke/facts";
import { Reveal } from "../kaitai-katazuke/motion";
import { KP_CTA_IDS, KP_IMAGES, SectionTitle, TripleButtons, phrase } from "../kaitai-katazuke-b/parts";
import { card, wrap } from "./top";

/* ───────── 7. Purchase records ───────── */
const ALSO = ["プレス機", "ボール盤", "フライス盤", "チェーンブロック", "高圧洗浄機", "エアツール・電動工具", "測定器", "木工機械"];

const CATEGORIES = [
  { label: "発電機・溶接機・コンプレッサー", href: "/products/hatsudenki-yosetsuki-konpuressa" },
  { label: "工作機械", href: "/products/kosaku-kikai-seimitsu-kako-kikai" },
  { label: "金属加工機械・板金機械", href: "/products/kinzoku-kako-kikai-bankin-kikai" },
  { label: "住宅工事機械工具・木工機械", href: "/products/jutaku-koji-kogu-daiku-kikai" },
  { label: "管工事機械・工具", href: "/products/kan-koji-kikai-kogu" },
];

export const Records = () => (
  <section id="kp-items" className="scroll-mt-16 bg-kp-pink py-14 lg:scroll-mt-20">
    <div className={wrap}>
      <SectionTitle en="ITEMS">
        <span className="inline-block">解体・片付けの現場で</span>
        <span className="inline-block">よく出る機械</span>
      </SectionTitle>
      <p className={`-mt-4 mb-7 text-center text-[15px] font-bold ${phrase}`}>
        ハディズの買取実績から。メーカーや年式がわからなくても、写真があれば査定できます。
      </p>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {KK_RECORDS.map((r, i) => (
          <Reveal as="li" key={r.title} delay={(i % 4) * 100} className={`${card} group overflow-hidden`}>
            <div className="relative aspect-[4/3] overflow-hidden bg-white">
              <Image
                src={r.src}
                alt={`${r.label}の買取実績：${r.title}`}
                fill
                sizes="(max-width: 768px) 45vw, 240px"
                className="object-contain p-1 transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-0 top-0 rounded-br-lg bg-kp-red px-2 py-0.5 text-[11px] font-black text-white">買取実績</span>
            </div>
            <div className="border-t-2 border-kp-beige px-3 pb-3 pt-2">
              <p data-jp className="text-sm font-black leading-tight min-[400px]:text-base sm:text-lg">{r.label}</p>
              <p className="mt-1 line-clamp-1 text-[11px] text-kp-brown/70 md:text-xs">{r.title}</p>
            </div>
          </Reveal>
        ))}
      </ul>

      <div className="mt-6 rounded-lg border-4 border-kp-line bg-white p-5">
        <p className="mb-3 font-black text-kp-red">ほかにも、こんな機械・工具を買い取っています</p>
        <ul className="flex flex-wrap gap-2">
          {ALSO.map((a) => (
            <li key={a} className="rounded-full bg-kp-beige px-3 py-1 text-xs font-bold md:text-sm">
              {a}
            </li>
          ))}
        </ul>
        <p className="mb-2 mt-5 font-black text-kp-red">種類ごとの買取品目</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {CATEGORIES.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="inline-flex items-center gap-0.5 text-sm font-bold underline decoration-kp-red decoration-2 underline-offset-4 hover:text-kp-red">
                {c.label}
                <ChevronRight className="h-4 w-4 text-kp-red" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/purchase-records" className="mt-5 inline-flex items-center gap-1 rounded-full bg-kp-red px-4 py-2 text-sm font-black text-white shadow-[0_3px_0_#9c2000] hover:brightness-110">
          買取実績をもっと見る
          <ChevronRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  </section>
);

/* ───────── 8. Who it's for ───────── */
const TARGETS = [
  {
    icon: HardHat,
    title: "解体工事業者様",
    body: "工場・倉庫・作業場の解体で残された機械や設備。重機が入る前の残置物整理の段階からご相談いただけます。",
  },
  {
    icon: Home,
    title: "遺品整理・生前整理業者様",
    body: "ご自宅の作業場や車庫に残された旋盤、溶接機、電動工具など。ご遺族様への買取金額のご提示にも使えます。",
  },
  {
    icon: PackageOpen,
    title: "不用品回収・片付け業者様",
    body: "回収品の中に機械や工具が混ざっていたら、処分に回す前に写真を見せてください。",
  },
  {
    icon: Building2,
    title: "原状回復・内装解体業者様",
    body: "テナント退去や事業所の閉鎖で出たコンプレッサー、作業台、工作機械など。",
  },
];

export const Targets = () => (
  <section className="bg-kp-beige py-14">
    <div className={wrap}>
      <SectionTitle en="FOR">
        <span className="inline-block">こんな業者様からの</span>
        <span className="inline-block">ご相談を</span>
        <span className="inline-block">お待ちしています</span>
      </SectionTitle>
      <ul className="grid gap-4 md:grid-cols-2">
        {TARGETS.map(({ icon: Icon, title, body }, i) => (
          <Reveal as="li" key={title} delay={(i % 2) * 120} className="overflow-hidden rounded bg-white shadow-[0_2px_6px_rgba(0,0,0,0.1)]">
            <h3 className="bg-kp-brown2 px-4 py-2 font-black text-white">{title}</h3>
            <div className="flex items-start gap-3 px-4 py-4">
              <Icon className="h-9 w-9 shrink-0 text-kp-red" aria-hidden />
              <p className={`text-[15px] leading-relaxed ${phrase}`}>{body}</p>
            </div>
          </Reveal>
        ))}
      </ul>
      <div className="mt-6 flex flex-col items-center gap-3 rounded-lg border-4 border-dashed border-kp-red bg-white px-5 py-6 text-center md:flex-row md:text-left">
        <span className="shrink-0 -rotate-2 rounded bg-kp-red px-4 py-1 text-sm font-black text-white">遺品整理・片付け業者様へ</span>
        <p className={`text-[15px] font-black leading-relaxed md:text-lg ${phrase}`}>
          ご依頼主へのお見積りから、機械の<span className="text-kp-red">買取額を差し引いて</span>ご提案できます。
          総額が下がるので、相見積りでも選ばれやすくなります。
        </p>
      </div>
      <p className="mt-5 text-center text-[11px] text-kp-brown/70 md:text-xs">
        ※ ハディズは機械・工具の買取専門店です。家具・家電・一般ごみの回収はしていません。
      </p>
      <p className={`mt-3 text-center text-sm font-bold ${phrase}`}>
        工場や倉庫を丸ごと閉める場合は、
        <Link href="/factory-service" className="font-black text-kp-red underline underline-offset-4">
          工場整理・閉鎖支援サービス
        </Link>
        もご覧ください。
      </p>
    </div>
  </section>
);

/* ───────── 9. Flow ───────── */
const STEPS = [
  { title: "写真を送る", body: "LINE・メール・お電話でご連絡ください。機械の全体と銘板の写真があればスムーズです。" },
  { title: "概算金額のご連絡", body: "写真をもとに、買取できるかどうかとおおよその金額をお伝えします。" },
  { title: "引取日の調整", body: "工期や解体の段取りに合わせて、お伺いする日時を決めます。" },
  { title: "引取・お支払い", body: "当社スタッフが現場で確認し、積み込みます。お支払いはその場で現金です。" },
];

export const Flow = () => (
  <section id="kp-flow" className="scroll-mt-16 bg-kp-pink py-14 lg:scroll-mt-20">
    <div className={wrap}>
      <SectionTitle en="FLOW">機械買取の流れ</SectionTitle>
      <ol className={`${card} mx-auto max-w-2xl p-5 md:p-8`}>
        {STEPS.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 120} className="relative flex gap-4 pb-6 last:pb-0">
            {i < STEPS.length - 1 && <span aria-hidden className="absolute left-5 top-11 h-[calc(100%-2.5rem)] w-0.5 bg-kp-line" />}
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-kp-red font-sans text-lg font-extrabold text-white">
              {i + 1}
            </span>
            <div>
              <h3 className="text-lg font-black text-kp-red">{s.title}</h3>
              <p className={`text-[15px] leading-relaxed ${phrase}`}>{s.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
      <p className="mx-auto mt-4 max-w-2xl text-[11px] text-kp-brown/70 md:text-xs">
        ※ 機械の買取には古物営業法に基づき、身分証明書のご提示をお願いしています。出張費・査定料は0円です。
      </p>
    </div>
  </section>
);

/* ───────── 10. Conclusion ───────── */
const license = CompanyProfile.find((c) => c.title === "古物商登録")?.info;

export const Conclusion = ({ display }: { display: string }) => (
  <section className="bg-kp-beige px-4 py-14 md:px-6">
    <div className="mx-auto max-w-3xl rounded-lg border-4 border-kp-line bg-white px-5 py-10 text-center md:px-10">
      <h2 className={`${display} mb-5 text-[1.8rem] leading-snug md:text-[2.6rem]`}>
        <span className="inline-block">捨てる前に、</span>
        <span className="inline-block">
          <span className="text-kp-red">写真を1枚</span>。
        </span>
      </h2>
      <p className={`inline bg-[linear-gradient(transparent_60%,#FFDAD1_60%)] text-lg font-black text-kp-red md:text-xl ${phrase}`}>
        その機械、処分費ではなく買取額になるかもしれません。
      </p>
      <p className={`mt-6 text-left text-[15px] font-medium leading-[1.9] md:text-center md:text-base ${phrase}`}>
        値段がつくかどうかは、見てみないとわかりません。処分の手配をする前に、まず写真を送ってください。査定は無料で、断っていただいても費用はかかりません。買い取った機械は、中古機械として次に使う人のもとへ届けます。
      </p>
      <ul className="mt-8 grid gap-2.5 text-left sm:grid-cols-3">
        {["創業25年以上の機械買取専門店", "出張費・査定料は無料", license ? `古物商許可 ${license}` : "古物商許可取得済み"].map((t) => (
          <li key={t} className="flex items-start gap-2 rounded bg-kp-red px-3 py-3 text-sm font-bold text-white md:text-[15px]">
            <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-kp-yellow" aria-hidden />
            <span data-jp>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ───────── 11. Service summary ───────── */
export const Summary = () => (
  <section id="kp-summary" aria-labelledby="kc-summary-heading" className="scroll-mt-16 bg-kp-pink py-14 lg:scroll-mt-20">
    <div className={wrap}>
      <div className="mb-8 text-center">
        <p className="mb-1 font-sans text-xs font-extrabold tracking-[0.25em] text-kp-red">SUMMARY</p>
        <h2 id="kc-summary-heading" className="flex items-center justify-center gap-3 text-2xl font-black tracking-[0.04em] md:text-[2rem]">
          <span aria-hidden className="hidden h-0.5 w-6 bg-kp-red sm:block md:w-12" />
          サービス概要
          <span aria-hidden className="hidden h-0.5 w-6 bg-kp-red sm:block md:w-12" />
        </h2>
      </div>
      <dl className={`${card} mx-auto max-w-3xl divide-y divide-[#E6D5C3] px-5`}>
        {KK_FACTS.map((f) => (
          <div key={f.term} className="grid gap-1 py-3 text-[15px] sm:grid-cols-[9.5rem_1fr] sm:gap-3">
            <dt className="font-black text-kp-red sm:text-kp-brown">{f.term}</dt>
            <dd className={phrase}>{f.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

/* ───────── 12. FAQ ───────── */
export const Faq = () => (
  <section id="kp-faq" className="scroll-mt-16 bg-kp-beige py-14 lg:scroll-mt-20">
    <div className="mx-auto max-w-3xl px-4 md:px-6">
      <SectionTitle en="FAQ">よくあるご質問</SectionTitle>
      <div className="space-y-2.5">
        {KK_FAQS.map((f, i) => (
          <details key={f.q} open={i === 0} className="group rounded bg-white shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
            <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 font-bold [&::-webkit-details-marker]:hidden">
              <MessageCircleQuestion className="h-6 w-6 shrink-0 text-kp-red" aria-hidden />
              <span className="flex-1 text-[15px]">{f.q}</span>
              <ChevronDown className="h-5 w-5 shrink-0 text-kp-red transition group-open:rotate-180" aria-hidden />
            </summary>
            <p className="border-t border-kp-beige px-4 py-3.5 pl-[3.25rem] text-[15px] leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/* ───────── 13. Contact ───────── */
export const Contact = ({ display }: { display: string }) => (
  <section id="kp-contact" aria-labelledby="kc-contact-heading" className="relative scroll-mt-16 overflow-hidden bg-kp-yellow pb-24 pt-12 lg:scroll-mt-20">
    <div
      aria-hidden
      className="absolute left-1/2 top-[30%] h-[260vmax] w-[260vmax] -translate-x-1/2 -translate-y-1/2 bg-[repeating-conic-gradient(from_0deg,rgba(255,255,255,0.55)_0deg_5deg,transparent_5deg_12deg)]"
    />
    <div className={`${wrap} relative text-center`}>
      <p data-jp className="mb-4 inline-block -rotate-2 rounded bg-kp-red px-4 py-1.5 text-sm font-black text-white md:text-base">
        現場からそのまま、<wbr />写真を送ってください
      </p>
      <h2 id="kc-contact-heading" className={`${display} mb-5 text-[1.9rem] leading-snug md:text-[3rem]`}>
        <span className="inline-block">
          <span className="text-kp-red">無料査定</span>・
        </span>
        <span className="inline-block">お問い合わせ</span>
      </h2>
      <div className="relative mx-auto max-w-3xl">
        {/* Staff cut-out beside the box, as in version B (decorative, desktop only) */}
        <div aria-hidden className="absolute -right-44 bottom-0 hidden aspect-[488/893] h-[360px] xl:block">
          <Image src={KP_IMAGES.staff} alt="" fill sizes="200px" className="object-contain object-bottom drop-shadow-[0_6px_10px_rgba(73,37,16,0.25)]" />
        </div>
        <div className={`${card} p-5 md:p-8`}>
          <p className={`mb-5 text-[15px] font-bold leading-relaxed md:text-lg ${phrase}`}>
            「この機械に値段はつく？」「来週の解体までに引き取れる？」
            <br className="hidden md:block" />
            そんなひと言からで構いません。機械に詳しいスタッフがお答えします。
          </p>
          <TripleButtons id={KP_CTA_IDS.contact} />
          <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold md:text-base">
            <Clock className="h-4 w-4 text-kp-red" aria-hidden />
            営業時間：10:00〜18:00
          </p>
        </div>
      </div>
    </div>
  </section>
);
