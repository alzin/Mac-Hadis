"use client";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import { useStickyCta } from "../kaitai-katazuke/useStickyCta";

import { KK_FAQS } from "../kaitai-katazuke/facts";
import { KP_CTA_IDS, SectionTitle, TripleButtons } from "./parts";

/** DESIGN.md faq-item: white rounded cards, speech-bubble icon, arrow on the right. */
export const Faq = () => (
  <section id="kk-faq" className="scroll-mt-16 bg-kk-black py-14 lg:scroll-mt-20">
    <div className="mx-auto max-w-3xl px-4 md:px-6">
      <SectionTitle en="FAQ">よくある質問</SectionTitle>
      <div className="space-y-2.5">
        {KK_FAQS.map((f, i) => (
          <details key={f.q} open={i === 0} className="group rounded bg-[#1c1c1c] shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
            <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 font-bold text-white [&::-webkit-details-marker]:hidden">
              <MessageCircleQuestion className="h-6 w-6 shrink-0 text-kk-orange" aria-hidden />
              <span className="flex-1 text-[15px]">{f.q}</span>
              <ChevronDown className="h-5 w-5 shrink-0 text-kk-orange transition group-open:rotate-180" aria-hidden />
            </summary>
            <p className="border-t border-white/10 px-4 py-3.5 pl-[3.25rem] text-[15px] leading-relaxed text-white">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/** Fixed bottom buttons, hidden while the hero or final CTA buttons are on screen. */
export const StickyBar = () => {
  const show = useStickyCta(KP_CTA_IDS.hero, KP_CTA_IDS.contact);
  return (
    <aside
      aria-label="お問い合わせ"
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-30 border-t-4 border-kk-orange bg-kk-black/95 px-3 py-2 shadow-[0_-4px_12px_rgba(0,0,0,0.12)] backdrop-blur transition-all duration-300 motion-reduce:transition-none ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto max-w-3xl">
        <TripleButtons compact />
      </div>
    </aside>
  );
};
