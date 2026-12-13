import { Mail, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";

import ContactDetails from "@/content/home/ContactDetails.json";

export const KP_IMAGES = {
  staff: "/images/kaitai-katazuke/hadis-buyback-staff.webp",
  truck: "/images/kaitai-katazuke/unic-truck-machine-loading.webp",
  icon: (slug: string) => `/images/kaitai-katazuke/icons/${slug}.webp`,
} as const;

export const KP_CTA_IDS = { hero: "kc-hero-cta", contact: "kc-contact-cta" } as const;

export const phrase = "[word-break:auto-phrase]";

/** DESIGN.md section-title: red text with thin lines either side. */
export const SectionTitle = ({ en, children }: { en?: string; children: ReactNode }) => (
  <div className="mb-8 text-center">
    {en && <p className="mb-1 font-sans text-xs font-extrabold tracking-[0.25em] text-kk-orange">{en}</p>}
    <h2 className={`flex items-center justify-center gap-3 text-2xl font-black leading-snug tracking-[0.04em] text-white md:text-[2rem] ${phrase}`}>
      <span aria-hidden className="hidden h-0.5 w-6 shrink-0 bg-kk-orange sm:block md:w-12" />
      <span>{children}</span>
      <span aria-hidden className="hidden h-0.5 w-6 shrink-0 bg-kk-orange sm:block md:w-12" />
    </h2>
  </div>
);

/** DESIGN.md band-heading: full-width red band with white bold text. */
export const BandHeading = ({ children }: { children: ReactNode }) => (
  <p data-jp className="relative bg-kk-orange px-4 py-3 text-center text-base font-black text-kk-ink min-[360px]:text-lg md:text-2xl">{children}</p>
);

/** Phone / LINE / mail, colour-coded per DESIGN.md (blue web, green LINE, orange phone). Links from ContactDetails.json. */
export const TripleButtons = ({ id, compact = false }: { id?: string; compact?: boolean }) => {
  const base = `flex items-center justify-center gap-2 rounded text-white shadow-[0_3px_0_rgba(0,0,0,0.2)] transition hover:-translate-y-0.5 hover:brightness-105 ${
    compact ? "flex-col px-1 py-1.5 text-[11px] sm:flex-row sm:px-4 sm:py-2.5 sm:text-base" : "px-3 py-3.5"
  }`;
  return (
    <div id={id} className={`grid gap-2 ${compact ? "grid-cols-[1.4fr_1fr_1fr]" : "grid-cols-1 sm:grid-cols-3 sm:gap-3"}`}>
      <a
        href={ContactDetails.phoneNumber.href}
        aria-label={`電話で相談する ${ContactDetails.phoneNumber.label}`}
        className={`${base} bg-gradient-to-b from-[#FF7500] to-[#FD7401] !text-kk-ink ${compact ? "" : "motion-safe:animate-cta-ring"}`}
      >
        <Phone className={compact ? "h-5 w-5" : "h-7 w-7"} aria-hidden />
        <span className="flex flex-col items-center leading-tight sm:items-start">
          <span className={`font-sans font-extrabold tracking-wide ${compact ? "whitespace-nowrap text-sm sm:text-lg" : "whitespace-nowrap text-2xl sm:text-xl lg:text-2xl"}`}>
            {ContactDetails.phoneNumber.label}
          </span>
          {!compact && <span className="text-xs font-bold">通話無料　10:00〜18:00</span>}
        </span>
      </a>
      <a
        href={ContactDetails.line.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-gradient-to-b from-[#08800A] to-[#067A08] font-black`}
      >
        <MessageCircle className={compact ? "h-5 w-5" : "h-7 w-7"} aria-hidden />
        <span className="flex flex-col items-center leading-tight sm:items-start">
          <span className={compact ? "" : "text-xl"}>LINE{compact ? "" : "で写真査定"}</span>
          {!compact && <span className="text-xs font-bold">写真を送るだけ</span>}
        </span>
      </a>
      <a href={ContactDetails.support.href} className={`${base} bg-gradient-to-b from-[#4a4a4a] to-[#343434] ring-2 ring-inset ring-white/70 font-black`}>
        <Mail className={compact ? "h-5 w-5" : "h-7 w-7"} aria-hidden />
        <span className="flex flex-col items-center leading-tight sm:items-start">
          <span className={compact ? "" : "text-xl"}>メール{compact ? "" : "で相談"}</span>
          {!compact && <span className="text-xs font-bold">フォームで送信</span>}
        </span>
      </a>
    </div>
  );
};

/** DESIGN.md cta-triple: white box, slanted-line heading, three coloured buttons. Repeated every few sections. */
export const CtaBox = ({ id, lead = "「解体・片付けの現場の件で」" }: { id?: string; lead?: string }) => (
  <div className="mx-auto max-w-3xl rounded-lg border border-kk-orange/50 bg-[#1c1c1c] px-4 py-6 shadow-[0_2px_6px_rgba(0,0,0,0.1)] md:px-8">
    <p data-jp className="mb-5 flex items-center justify-center gap-4 text-center text-base font-black leading-snug text-white min-[360px]:text-lg md:text-2xl">
      <span aria-hidden className="hidden text-3xl font-light text-kk-muted sm:inline">＼</span>
      <span>
        <span className="inline-block text-kk-orange">{lead}と</span>
        <br />
        <span className="inline-block">お気軽に</span>
        <span className="inline-block">お問い合わせください</span>
      </span>
      <span aria-hidden className="hidden text-3xl font-light text-kk-muted sm:inline">／</span>
    </p>
    <TripleButtons id={id} />
  </div>
);
