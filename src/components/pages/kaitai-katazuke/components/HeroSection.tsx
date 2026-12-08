import Image from "next/image";

import { KK_CTA_IDS, KK_IMAGES, noBreak } from "../constants";
import { KkCtaButtons } from "./KkCtaButtons";

/** Slanted photo collage (big pickup scene + two smaller job-site shots). */
const Collage = () => (
  <div className="relative grid h-full grid-cols-2 grid-rows-[1.35fr_1fr] gap-2">
    <div className="relative col-span-2 overflow-hidden [clip-path:polygon(8%_0,100%_0,100%_100%,0_100%)]">
      <Image
        src={KK_IMAGES.hero}
        alt="解体現場から中古コンプレッサーをユニック車に積み込む作業"
        fill
        priority
        fetchPriority="high"
        sizes="(max-width: 1024px) 100vw, 55vw"
        className="object-cover object-[70%_center]"
      />
    </div>
    <div className="relative overflow-hidden [clip-path:polygon(0_0,100%_0,92%_100%,0_100%)]">
      <Image
        src={KK_IMAGES.clearing}
        alt="片付け現場で旋盤の銘板を確認するスタッフ"
        fill
        sizes="(max-width: 1024px) 50vw, 28vw"
        className="object-cover"
      />
      <span className="absolute bottom-0 left-0 bg-kk-orange px-2 py-0.5 text-[11px] font-bold italic text-kk-ink md:text-xs">
        遺品整理・片付け
      </span>
    </div>
    <div className="relative overflow-hidden [clip-path:polygon(8%_0,100%_0,100%_100%,0_100%)]">
      <Image
        src={KK_IMAGES.photo}
        alt="銘板をスマートフォンで撮影する様子"
        fill
        sizes="(max-width: 1024px) 50vw, 28vw"
        className="object-cover"
      />
      <span className="absolute bottom-0 right-0 bg-kk-orange px-2 py-0.5 text-[11px] font-bold italic text-kk-ink md:text-xs">
        写真1枚で査定
      </span>
    </div>
  </div>
);

export const HeroSection = () => (
  <section
    aria-label="解体・片付け業者様向け 機械買取"
    className="relative isolate overflow-hidden bg-kk-black text-white"
  >
    {/* Vertical English rail, as on the dark tool LPs studied */}
    <p
      aria-hidden
      className="absolute right-2 top-1/2 -z-10 hidden -translate-y-1/2 font-sans text-[11px] font-bold uppercase tracking-[0.5em] text-white/25 [writing-mode:vertical-rl] xl:block"
    >
      Machine Buyback for Demolition &amp; Clearing
    </p>

    <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 pb-12 pt-10 lg:min-h-[calc(100vh-80px)] lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-10 lg:px-10 lg:py-14">
      <div>
        <p className="mb-6 inline-block -skew-x-12 bg-kk-orange px-5 py-1.5 text-kk-ink">
          <span className="block skew-x-12 text-sm font-black tracking-wider md:text-base">
            解体業者様・片付け業者様へ
          </span>
        </p>

        <h1 className={`mb-6 text-[2.15rem] font-black italic leading-[1.25] tracking-wide sm:text-5xl xl:text-[3.4rem] ${noBreak}`}>
          現場で出た機械、
          <br />
          処分せずに
          <br className="sm:hidden" />
          <span className="text-kk-orange">売りませんか。</span>
        </h1>

        <p className={`mb-8 text-lg font-bold leading-relaxed text-white/95 sm:text-xl ${noBreak}`}>
          お金を払って捨てるはずだった機械が、
          <br className="hidden sm:block" />
          ハディズの買取で<span className="border-b-2 border-kk-orange">現場の利益</span>に変わります。
        </p>

        <KkCtaButtons id={KK_CTA_IDS.hero} />

        <p className={`mt-5 text-sm text-white/75 md:text-[15px] ${noBreak}`}>
          解体工事／遺品整理・生前整理／不用品回収・片付け／原状回復の業者様　1台からご相談ください
        </p>
      </div>

      <div className="h-[340px] sm:h-[440px] lg:h-[560px]">
        <Collage />
      </div>
    </div>
  </section>
);
