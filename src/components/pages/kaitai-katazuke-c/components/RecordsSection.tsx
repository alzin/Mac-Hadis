import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { KK_RECORDS, noBreak } from "../constants";
import { KkCtaButtons } from "./KkCtaButtons";
import { Reveal } from "../../kaitai-katazuke/motion";

const ALSO = ["プレス機", "ボール盤", "フライス盤", "チェーンブロック", "高圧洗浄機", "エアツール・電動工具", "測定器", "木工機械"];

/** Category pages on the main site, so visitors (and crawlers) can go deeper on each kind of machine. */
const CATEGORIES = [
  { label: "発電機・溶接機・コンプレッサー", href: "/products/hatsudenki-yosetsuki-konpuressa" },
  { label: "工作機械", href: "/products/kosaku-kikai-seimitsu-kako-kikai" },
  { label: "金属加工機械・板金機械", href: "/products/kinzoku-kako-kikai-bankin-kikai" },
  { label: "住宅工事機械工具・木工機械", href: "/products/jutaku-koji-kogu-daiku-kikai" },
  { label: "管工事機械・工具", href: "/products/kan-koji-kikai-kogu" },
];

export const RecordsSection = () => (
  <section id="kk-items" className="scroll-mt-16 bg-kp-beige py-16 text-kp-brown lg:scroll-mt-20 lg:py-24">
    <div className="mx-auto max-w-6xl px-5">
      <p className="mb-2 text-center font-sans text-sm font-semibold italic tracking-[0.2em] text-kp-red">ITEMS</p>
      <h2 className={`mb-3 text-center text-2xl font-black italic tracking-[0.06em] md:text-[2rem] ${noBreak}`}>
        <span className="inline-block">解体・片付けの現場で</span>
        <span className="inline-block">よく出る機械</span>
      </h2>
      <p className={`mb-10 text-center text-sm text-kp-brown/70 md:text-base ${noBreak}`}>
        ハディズの買取実績から。メーカーや年式がわからなくても、写真があれば査定できます。
      </p>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {KK_RECORDS.map((r, i) => (
          <Reveal as="li" key={r.title} delay={(i % 4) * 100} className="group relative flex flex-col overflow-hidden border-b-4 border-kp-red bg-kp-pink">
            {/* Whole machine on a light panel, so it reads at a glance (no crop, no darkening) */}
            <div className="relative aspect-[4/3] overflow-hidden bg-white">
              <Image
                src={r.src}
                alt={`${r.label}の買取実績：${r.title}`}
                fill
                sizes="(max-width: 768px) 45vw, 280px"
                className="object-contain transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-0 top-0 bg-kp-red px-2 py-0.5 text-[11px] font-bold italic text-white">
                買取実績
              </span>
            </div>
            <div className="px-3 pb-3 pt-2.5">
              <p data-jp className="text-sm font-black italic leading-tight min-[400px]:text-base sm:text-lg lg:text-xl">{r.label}</p>
              <p className="mt-1 line-clamp-1 text-[11px] text-kp-brown/70 md:text-xs">{r.title}</p>
            </div>
          </Reveal>
        ))}
      </ul>

      <div className="mt-8 border border-kp-brown/15 p-5">
        <p className="mb-3 text-sm font-bold md:text-base">ほかにも、こんな機械・工具を買い取っています</p>
        <ul className="flex flex-wrap gap-2">
          {ALSO.map((a) => (
            <li key={a} className="bg-kp-pink px-3 py-1 text-xs font-bold md:text-sm">
              {a}
            </li>
          ))}
        </ul>
        <p className="mb-2 mt-5 text-sm font-bold md:text-base">種類ごとの買取品目</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {CATEGORIES.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="inline-flex items-center gap-0.5 text-sm text-kp-brown/90 underline decoration-kp-red underline-offset-4 hover:text-kp-red">
                {c.label}
                <ChevronRight className="h-4 w-4 text-kp-red" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/purchase-records"
          className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-kp-red underline-offset-4 hover:underline"
        >
          買取実績をもっと見る
          <ChevronRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <p className={`mb-5 mt-10 text-center text-base font-bold md:text-lg ${noBreak}`}>
        この中にない機械も、まずは写真を送ってください。
      </p>
      <KkCtaButtons position="items" mail={false} className="mx-auto max-w-md sm:max-w-none sm:justify-center" />
    </div>
  </section>
);
