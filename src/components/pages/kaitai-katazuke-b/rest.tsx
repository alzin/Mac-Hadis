"use client";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import { useEffect, useState } from "react";

import { KK_FAQS } from "../kaitai-katazuke/facts";
import { KP_CTA_IDS, SectionTitle, TripleButtons } from "./parts";

/** DESIGN.md faq-item: white rounded cards, speech-bubble icon, arrow on the right. */
export const Faq = () => (
  <section id="kp-faq" className="scroll-mt-16 bg-kp-beige py-14 lg:scroll-mt-20">
    <div className="mx-auto max-w-3xl px-4 md:px-6">
      <SectionTitle en="FAQ">よくある質問</SectionTitle>
      <div className="space-y-2.5">
        {KK_FAQS.map((f, i) => (
          <details key={f.q} open={i === 0} className="group rounded bg-white shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
            <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 font-bold text-kp-brown [&::-webkit-details-marker]:hidden">
              <MessageCircleQuestion className="h-6 w-6 shrink-0 text-kp-red" aria-hidden />
              <span className="flex-1 text-[15px]">{f.q}</span>
              <ChevronDown className="h-5 w-5 shrink-0 text-kp-red transition group-open:rotate-180" aria-hidden />
            </summary>
            <p className="border-t border-kp-beige px-4 py-3.5 pl-[3.25rem] text-[15px] leading-relaxed text-kp-brown">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/** Fixed bottom buttons, hidden while the hero or final CTA buttons are on screen. */
export const StickyBar = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const els = Object.values(KP_CTA_IDS)
      .map((id) => document.getElementById(id))
      .filter((e): e is HTMLElement => !!e);
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setShow(seen.size === 0);
    });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return (
    <aside
      aria-label="お問い合わせ"
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-30 border-t-4 border-kp-red bg-white/95 px-3 py-2 shadow-[0_-4px_12px_rgba(0,0,0,0.12)] backdrop-blur transition-all duration-300 motion-reduce:transition-none ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto max-w-3xl">
        <TripleButtons compact />
      </div>
    </aside>
  );
};
