import { BadgeCheck } from "lucide-react";

import CompanyProfile from "@/content/home/CompanyProfile.json";
import { noBreak } from "../constants";

const license = CompanyProfile.find((c) => c.title === "古物商登録")?.info;

/** DESIGN.md「結論」: the one white section. Orange triangle, bold heading, orange underlined lead. */
export const ConclusionSection = () => (
  <section className="bg-kk-white py-16 text-kk-charcoal lg:py-24">
    <div className="mx-auto max-w-3xl px-5 text-center">
      <div aria-hidden className="mx-auto mb-6 h-10 w-12 bg-kk-orange [clip-path:polygon(0_0,100%_0,50%_100%)]" />
      <h2 className={`mb-5 text-[1.75rem] font-black leading-snug tracking-[0.12em] md:text-[2.4rem] ${noBreak}`}>
        捨てる前に、
        <br className="sm:hidden" />
        写真を1枚。
      </h2>
      <p className={`mb-6 inline text-lg font-bold text-[#B85400] underline decoration-kk-orange decoration-2 underline-offset-8 md:text-xl ${noBreak}`}>
        その機械、処分費ではなく買取額になるかもしれません。
      </p>
      <p className={`mt-8 text-[15px] font-medium leading-[1.95] md:text-base ${noBreak}`}>
        値段がつくかどうかは、見てみないとわかりません。処分の手配をする前に、まず写真を送ってください。査定は無料で、断っていただいても費用はかかりません。買い取った機械は、中古機械として次に使う人のもとへ届けます。
      </p>

      <ul className="mt-10 grid gap-3 text-left text-sm sm:grid-cols-3 md:text-[15px]">
        {["創業25年以上の機械買取専門店", "出張費・査定料は無料", license ? `古物商許可 ${license}` : "古物商許可取得済み"].map((t) => (
          <li key={t} className="flex items-start gap-2 border border-kk-charcoal/15 bg-white p-3 font-bold">
            <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-kk-orange" aria-hidden />
            <span className="[word-break:auto-phrase]">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
