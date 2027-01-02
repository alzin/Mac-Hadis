import { ImageIcon } from "lucide-react";

import { FactoryCtaButtons } from "../factory-service/components/FactoryCtaButtons";
import { FACTORY_CTA_IDS } from "../factory-service/constants";
import { Tbd } from "./Tbd";

// Empty until the client sends real cases. Company names stay hidden.
const CASES = ["事例1", "事例2", "事例3"];
const PHOTOS = ["作業前", "作業後"];
const ITEMS = [
  "工場の種類・広さ",
  "対応した範囲",
  "現地調査から完了までの日数",
  "買取額と撤去費用の差し引き",
];

export const CasesSection = () => (
  <section id="cases" className="scroll-mt-16 bg-white py-20 lg:scroll-mt-20">
    <div className="fs-container mx-auto max-w-6xl px-5">
      <h2 className="mb-12 text-center text-3xl font-bold text-factory-teal">実際の事例</h2>

      <div className="mb-10 grid gap-8 lg:grid-cols-3">
        {CASES.map((name) => (
          <article key={name} className="overflow-hidden rounded-lg bg-factory-sky50">
            <div className="grid grid-cols-2 gap-1">
              {PHOTOS.map((label) => (
                <div
                  key={label}
                  className="flex aspect-square flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-400 bg-gray-100 text-gray-600"
                >
                  <ImageIcon className="h-8 w-8" aria-hidden />
                  <span className="text-sm font-bold">{label}の写真</span>
                  <Tbd />
                </div>
              ))}
            </div>
            <div className="p-6">
              <h3 className="mb-4 text-xl font-bold text-factory-teal">{name}</h3>
              <dl className="space-y-3">
                {ITEMS.map((item) => (
                  <div key={item}>
                    <dt className="mb-1 font-bold">{item}</dt>
                    <dd><Tbd /></dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-xl bg-factory-teal p-6 md:p-8">
        <FactoryCtaButtons id={FACTORY_CTA_IDS.cases} className="sm:justify-center" />
      </div>
    </div>
  </section>
);
