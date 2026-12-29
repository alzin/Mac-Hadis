import { useSearchParams } from "next/navigation";
import type React from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

import { FACTORY_CTA_IDS, FACTORY_HERO_IMAGE, noBreak } from "../constants";
import { FactoryCtaButtons } from "./FactoryCtaButtons";

const Y = ({ children }: { children: React.ReactNode }) => (
  <span className="text-factory-yellow">{children}</span>
);

const HEADLINES: Record<string, React.ReactNode> = {
  a: (
    <>
      工場閉鎖の<wbr />機械<Y>買取</Y>・<wbr /><Y>撤去</Y>・<Y>清掃</Y>、<wbr />まとめて<wbr />ハディズに<wbr />お任せください。
    </>
  ),
  b: (
    <>
      工場閉鎖、<wbr />何社にも<wbr />頼まなくて<wbr />大丈夫です。<wbr /><Y>買取</Y>から<wbr /><Y>撤去</Y>・<Y>清掃</Y>まで<wbr />一括対応。
    </>
  ),
  c: (
    <>
      工場閉鎖の<wbr />業者手配は、<wbr /><Y>ハディズ1社</Y>で<wbr />済みます。
    </>
  ),
};

export const HeroSection = () => {
  const variant = useSearchParams().get("h") ?? "a";
  return (
    <section
      aria-label="工場整理・閉鎖支援サービス"
      className="relative isolate flex items-center overflow-hidden bg-factory-teal text-white lg:min-h-[calc(100vh-80px)]"
    >
      <Image
        src={FACTORY_HERO_IMAGE}
        alt="工場の機械設備を撤去・搬出するハディズの作業風景"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover object-[72%_center] lg:object-center"
      />
      {/* Overlay: solid on mobile, dark-left → clear-right on desktop so the photo stays visible */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b2f3d]/90 via-factory-teal/75 to-[#0b2f3d]/95 lg:bg-gradient-to-r lg:from-[#0b2f3d]/95 lg:via-factory-teal/70 lg:to-transparent"
      />

      <div className="mx-auto w-full max-w-7xl px-5 py-14 lg:px-10 lg:py-20">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-factory-yellow px-4 py-1.5 text-sm font-bold text-factory-teal md:text-base">
            <span className="h-2 w-2 rounded-full bg-factory-teal" aria-hidden />
            工場の閉鎖・移転・廃業をお考えの方へ
          </p>

          <h1
            className={`mb-6 text-[1.75rem] font-black leading-[1.3] tracking-tight drop-shadow-md sm:text-4xl lg:text-[2.75rem] xl:text-5xl xl:leading-[1.25] ${noBreak}`}
          >
            {HEADLINES[variant]}
          </h1>

          <div className="mb-8 flex items-start gap-3 rounded-xl border border-white/20 bg-[#0b2f3d]/50 p-4 backdrop-blur-sm md:p-5">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-factory-yellow" aria-hidden />
            <p className={`text-base leading-relaxed text-white/95 md:text-lg ${noBreak}`}>
              買取額は
              <strong className="font-bold text-factory-yellow">撤去・処分費用と相殺</strong>
              するので、<wbr />費用の負担を抑えられます。<wbr />現地調査・見積もりは無料です。
            </p>
          </div>

          {/* CTAs — the sticky bottom bar is hidden while these are visible */}
          <FactoryCtaButtons id={FACTORY_CTA_IDS.hero} />

          <p className={`mt-5 text-sm text-white/90 drop-shadow md:text-base ${noBreak}`}>
            弁護士様／事業主様／不動産会社様　お気軽にご相談ください
          </p>
        </div>
      </div>
    </section>
  );
};
