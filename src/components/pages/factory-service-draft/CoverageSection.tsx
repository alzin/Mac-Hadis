import { Check } from "lucide-react";

const COVERAGE = [
  "機械の買取",
  "機械の撤去・搬出（配管・配線の処理、床アンカーの撤去・補修を含む）",
  "清掃",
  "机・棚・廃材など機械以外のもの",
  "撤去したものの処分",
];

export const CoverageSection = () => (
  <section className="bg-white pb-20">
    <div className="fs-container mx-auto max-w-4xl px-5">
      <h2 className="mb-8 text-center text-3xl font-bold text-factory-teal">
        ハディズで対応すること
      </h2>
      <ul className="divide-y divide-factory-sky/30 rounded-xl border-2 border-factory-sky bg-factory-sky50 px-5 md:px-8 md:text-lg">
        {COVERAGE.map((work) => (
          <li key={work} className="flex items-start gap-4 py-4 font-medium">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-factory-teal text-white">
              <Check className="h-5 w-5" aria-hidden />
            </span>
            {work}
          </li>
        ))}
      </ul>
    </div>
  </section>
);
