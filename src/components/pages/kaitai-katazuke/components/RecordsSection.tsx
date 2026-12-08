import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { KK_RECORDS, noBreak } from "../constants";

const ALSO = ["プレス機", "ボール盤", "フライス盤", "チェーンブロック", "高圧洗浄機", "エアツール・電動工具", "測定器", "木工機械"];

export const RecordsSection = () => (
  <section id="kk-items" className="scroll-mt-16 bg-kk-black py-16 text-white lg:scroll-mt-20 lg:py-24">
    <div className="mx-auto max-w-6xl px-5">
      <p className="mb-2 text-center font-sans text-sm font-semibold italic tracking-[0.2em] text-kk-orange">ITEMS</p>
      <h2 className={`mb-3 text-center text-2xl font-black italic tracking-[0.06em] md:text-[2rem] ${noBreak}`}>
        解体・片付けの現場でよく出る機械
      </h2>
      <p className={`mb-10 text-center text-sm text-kk-muted md:text-base ${noBreak}`}>
        ハディズの買取実績から。メーカーや年式がわからなくても、写真があれば査定できます。
      </p>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {KK_RECORDS.map((r) => (
          <li key={r.title} className="group relative aspect-[4/5] overflow-hidden bg-kk-charcoal">
            <Image
              src={r.src}
              alt={r.title}
              fill
              sizes="(max-width: 768px) 45vw, 280px"
              className="object-cover brightness-[0.85] saturate-[0.9] transition duration-500 group-hover:scale-105 group-hover:brightness-100"
            />
            {/* Spotlight: dark edges so each machine reads like a product shot on black */}
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_35%,rgba(1,1,1,0.75)_100%)]"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-kk-black via-kk-black/80 to-transparent" />
            <span className="absolute left-0 top-0 bg-kk-orange px-2 py-0.5 text-[11px] font-bold italic text-kk-ink">
              買取実績
            </span>
            <div className="absolute inset-x-0 bottom-0 border-b-4 border-kk-orange px-3 pb-3">
              <p className="text-base font-black italic leading-tight sm:text-lg lg:text-xl">{r.label}</p>
              <p className="mt-1 line-clamp-1 text-[11px] text-kk-muted md:text-xs">{r.title}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 border border-white/15 p-5">
        <p className="mb-3 text-sm font-bold md:text-base">ほかにも、こんな機械・工具を買い取っています</p>
        <ul className="flex flex-wrap gap-2">
          {ALSO.map((a) => (
            <li key={a} className="bg-kk-charcoal px-3 py-1 text-xs font-bold md:text-sm">
              {a}
            </li>
          ))}
        </ul>
        <Link
          href="/purchase-records"
          className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-kk-orange underline-offset-4 hover:underline"
        >
          買取実績をもっと見る
          <ChevronRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  </section>
);
