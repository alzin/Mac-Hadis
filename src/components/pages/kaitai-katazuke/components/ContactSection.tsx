import Image from "next/image";
import { Clock } from "lucide-react";

import { KK_CTA_IDS, KK_IMAGES, cutTop, noBreak } from "../constants";
import { KkCtaButtons } from "./KkCtaButtons";
import { LineQr } from "./LineQr";

/** DESIGN.md「CTA」: slanted black band with the buttons in the middle. Bookends the hero photo. */
export const ContactSection = () => (
  <section
    id="kk-contact"
    aria-labelledby="kk-contact-heading"
    className={`relative isolate -mt-[4vw] scroll-mt-16 overflow-hidden bg-kp-beige pb-24 pt-[calc(4vw+4rem)] text-kp-brown lg:scroll-mt-20 lg:pb-28 ${cutTop}`}
  >
    <Image src={KK_IMAGES.hero} alt="" fill sizes="100vw" className="-z-20 object-cover object-[75%_center]" />
    <div aria-hidden className="absolute inset-0 -z-10 bg-kp-beige/85" />

    <div className="mx-auto max-w-4xl px-5 text-center">
      <p className="mb-5 inline-block -skew-x-12 bg-kp-red px-5 py-1.5 text-white">
        <span data-jp className="block skew-x-12 text-sm font-black md:text-base">現場からそのまま、<wbr />写真を送ってください</span>
      </p>
      <h2
        id="kk-contact-heading"
        className={`mb-5 text-3xl font-black italic leading-tight tracking-[0.06em] md:text-5xl ${noBreak}`}
      >
        無料査定・お問い合わせ
      </h2>
      <p className={`mx-auto mb-10 max-w-2xl text-[15px] leading-relaxed text-kp-brown/90 md:text-lg ${noBreak}`}>
        「この機械に値段はつく？」「来週の解体までに引き取れる？」
        <br className="hidden md:block" />
        そんなひと言からで構いません。LINEで写真を送っていただければ、概算の金額までお伝えします。機械に詳しいスタッフがお答えします。
      </p>

      <KkCtaButtons position="contact" id={KK_CTA_IDS.contact} className="mx-auto max-w-md sm:max-w-none sm:justify-center" />
      <LineQr position="contact" className="mx-auto mt-5" />

      <p className="mt-6 inline-flex items-center gap-1.5 text-sm text-kp-brown/85 md:text-base">
        <Clock className="h-4 w-4 text-kp-red" aria-hidden />
        営業時間：9:00〜18:00
      </p>
    </div>
  </section>
);
