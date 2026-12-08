import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

import { KK_FAQS } from "../facts";

export const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <section id="kk-faq" className="scroll-mt-16 bg-kk-white py-16 text-kk-charcoal lg:scroll-mt-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <p className="mb-2 text-center font-sans text-sm font-semibold italic tracking-[0.2em] text-[#B85400]">FAQ</p>
        <h2 className="mb-10 text-center text-2xl font-black italic tracking-[0.06em] md:text-[2rem]">よくあるご質問</h2>
        <ul className="space-y-3">
          {KK_FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-l-4 border-kk-orange bg-white shadow-[0_1px_0_rgba(0,0,0,0.08)] ring-1 ring-kk-charcoal/10">
                <button
                  type="button"
                  id={`${base}-q${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${base}-a${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-3 px-4 py-4 text-left font-bold md:px-5"
                >
                  <span className="font-sans text-xl font-semibold italic text-kk-orange">Q</span>
                  <span className="flex-1 text-[15px] md:text-base">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 transition ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
                <div
                  id={`${base}-a${i}`}
                  role="region"
                  aria-labelledby={`${base}-q${i}`}
                  hidden={!isOpen}
                  className="px-4 pb-5 md:px-5"
                >
                  <p className="flex gap-3 text-[15px] leading-relaxed">
                    <span className="font-sans text-xl font-semibold italic text-kk-charcoal/50">A</span>
                    <span className="flex-1">{f.a}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
