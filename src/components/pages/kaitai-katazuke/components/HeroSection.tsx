import Image from "next/image";
import { Camera, Truck, Wrench } from "lucide-react";

import { KK_CTA_IDS, KK_IMAGES, noBreak } from "../constants";
import { KkCtaButtons } from "./KkCtaButtons";

const CHIPS = [
  { icon: Camera, label: "LINEの写真で査定" },
  { icon: Truck, label: "ユニック車で引取" },
  { icon: Wrench, label: "古い・動かない機械も" },
];

export const HeroSection = () => (
  <section
    aria-label="解体・片付け業者様向け 機械買取"
    className="relative isolate overflow-hidden bg-kk-black text-white lg:min-h-[calc(100vh-80px)]"
  >
    <Image
      src={KK_IMAGES.hero}
      alt="解体現場から中古コンプレッサーをユニック車に積み込む作業"
      fill
      priority
      fetchPriority="high"
      sizes="100vw"
      className="-z-20 object-cover object-[75%_center]"
    />
    <div
      aria-hidden
      className="absolute inset-0 -z-10 bg-gradient-to-b from-kk-black/85 via-kk-black/70 to-kk-black/95 lg:bg-gradient-to-r lg:from-kk-black/95 lg:via-kk-black/70 lg:to-transparent"
    />
    {/* Slanted orange panel, the signature shape of DESIGN.md's first view */}
    <div
      aria-hidden
      className="absolute -left-24 top-0 -z-10 hidden h-full w-[40%] -skew-x-12 border-r-[10px] border-kk-orange bg-kk-orange/10 lg:block"
    />

    <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-20 pt-12 lg:min-h-[calc(100vh-80px)] lg:justify-center lg:px-10 lg:pb-28">
      <div className="max-w-2xl">
        <p className="mb-6 inline-block -skew-x-12 bg-kk-orange px-5 py-1.5 text-kk-ink">
          <span className="block skew-x-12 text-sm font-black tracking-wider md:text-base">
            解体業者様・片付け業者様へ
          </span>
        </p>

        <h1
          className={`mb-6 text-[2.15rem] font-black italic leading-[1.25] tracking-wide drop-shadow-lg sm:text-5xl lg:text-[3.5rem] ${noBreak}`}
        >
          現場で出た機械、
          <br />
          処分せずに
          <br className="sm:hidden" />
          <span className="text-kk-orange">売りませんか。</span>
        </h1>

        <p className={`mb-7 text-lg font-bold leading-relaxed text-white/95 sm:text-xl lg:text-[1.4rem] ${noBreak}`}>
          お金を払って捨てるはずだった機械が、
          <br className="hidden sm:block" />
          ハディズの買取で<span className="border-b-2 border-kk-orange">現場の利益</span>に変わります。
        </p>

        <ul className="mb-8 flex flex-wrap gap-2">
          {CHIPS.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="inline-flex items-center gap-2 border border-white/30 bg-kk-black/60 px-3 py-2 text-sm font-bold backdrop-blur-sm md:text-base"
            >
              <Icon className="h-4 w-4 text-kk-orange md:h-5 md:w-5" aria-hidden />
              {label}
            </li>
          ))}
        </ul>

        <KkCtaButtons id={KK_CTA_IDS.hero} />

        <p className={`mt-5 text-sm text-white/80 md:text-base ${noBreak}`}>
          解体工事／遺品整理・生前整理／不用品回収・片付け／原状回復の業者様　1台からご相談ください
        </p>
      </div>
    </div>

    {/* Diagonal edge into the next (black) section */}
    <div aria-hidden className="absolute inset-x-0 bottom-0 h-[5vw] bg-kk-black [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
  </section>
);
