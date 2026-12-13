import { KK_FACTS } from "../../kaitai-katazuke/facts";
import { noBreak } from "../constants";

/**
 * サービス概要: the whole offer as short, self-contained facts. Helps visitors who skim,
 * and gives search engines and AI assistants one place to quote from.
 */
export const ServiceSummarySection = () => (
  <section id="kk-summary" aria-labelledby="kk-summary-heading" className="scroll-mt-16 bg-kp-pink py-16 text-kp-brown lg:scroll-mt-20 lg:py-20">
    <div className="mx-auto max-w-4xl px-5">
      <p className="mb-2 text-center font-sans text-sm font-semibold italic tracking-[0.2em] text-kp-red">SUMMARY</p>
      <h2 id="kk-summary-heading" className={`mb-8 text-center text-2xl font-black italic tracking-[0.06em] md:text-[2rem] ${noBreak}`}>
        サービス概要
      </h2>
      <dl className="border-t-4 border-kp-red bg-white">
        {KK_FACTS.map((f) => (
          <div key={f.term} className="grid border-b border-kp-brown/10 md:grid-cols-[12rem_1fr]">
            <dt className="bg-kp-brown/[0.04] px-4 pb-1 pt-3 text-sm font-black md:py-4 md:text-[15px]">{f.term}</dt>
            <dd className={`px-4 pb-3 pt-1 text-sm leading-relaxed md:py-4 md:text-[15px] ${noBreak}`}>{f.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
