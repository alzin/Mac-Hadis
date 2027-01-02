import Image from "next/image";
import Link from "next/link";

import { FACTORY_CTA_IDS } from "../factory-service/constants";
import { FactoryCtaButtons } from "../factory-service/components/FactoryCtaButtons";

const BLOGS = "https://mac-hadis.s3.ap-northeast-1.amazonaws.com/blogs";
const TSURU = `${BLOGS}/【債務整理・財産換価】　金型工場設備一式の買取実績｜山梨県都留市`;
const NARASHINO = `${BLOGS}/【板金機械買取レポ】大型板金機械も技術と工夫で難所を攻略！－千葉県習志野市－`;
const BAKERY = `${BLOGS}/2階の窓から製パン機械・包装機を搬出・買取｜重量約530kgの大型機械にも対応`;

// Every fact comes from the linked blog post. Floor area, days from survey to
// completion and price details are not published there, so they are left out.
const CASES = [
  {
    factory: "金型製作工場（山梨県都留市）",
    scope: "設備一式の買取・搬出",
    detail: "放電加工機、レーザー加工機、プレスなどの機械に加え、机や棚、材料もまとめて買い取りました。",
    photos: [
      { src: `${TSURU}/blog-34-14.jpg`, label: "作業前" },
      { src: `${TSURU}/blog-34-11.jpg`, label: "作業後" },
    ],
    blog: "【債務整理・財産換価】金型工場設備一式の買取実績｜山梨県都留市",
  },
  {
    factory: "板金加工の作業場（千葉県習志野市）",
    scope: "板金機械・工具の一括買取・搬出",
    detail: "出入口の幅は約170cm、床に50cmの高低差がある現場から、幅350cmの折り曲げ機などを運び出しました。",
    photos: [
      { src: `${NARASHINO}/今回の買取商品(3).jpg`, label: "作業前" },
      { src: `${NARASHINO}/作業終了後の写真(1).jpg`, label: "作業後" },
    ],
    blog: "【板金機械買取レポ】大型板金機械も技術と工夫で難所を攻略！－千葉県習志野市－",
  },
  {
    factory: "製パン工場（建物の2階）",
    scope: "製パン機械・包装機械4台の買取・搬出",
    detail: "約530kgのミキサーなど4台を、2階の窓からクレーンで搬出。準備から積み込みまで約5時間でした。",
    photos: [
      { src: `${BAKERY}/blog38_5.jpeg`, label: "作業前", position: "object-right" },
      { src: `${BAKERY}/blog38_12.jpeg`, label: "搬出中" },
    ],
    blog: "製パン機械・包装機を2階の窓から搬出・買取｜約530kg対応 | 機械工具買取ハディズ",
  },
];

export const CasesSection = () => (
  <section id="cases" className="scroll-mt-16 bg-white py-20 lg:scroll-mt-20">
    <div className="fs-container mx-auto max-w-6xl px-5">
      <h2 className="mb-12 text-center text-3xl font-bold text-factory-teal">実際の事例</h2>

      <div className="mb-10 grid gap-8 lg:grid-cols-3">
        {CASES.map((c) => (
          <article key={c.blog} className="flex flex-col overflow-hidden rounded-lg bg-factory-sky50">
            <div className="grid grid-cols-2 gap-1">
              {c.photos.map((p) => (
                <figure key={p.src} className="relative aspect-[3/4] bg-gray-200">
                  <Image
                    src={p.src}
                    alt={`${c.factory}の${p.label}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 200px"
                    className={`object-cover ${"position" in p ? p.position : ""}`}
                  />
                  <figcaption className="absolute left-0 top-0 bg-factory-teal px-3 py-1 text-sm font-bold text-white">
                    {p.label}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="mb-3 text-xl font-bold text-factory-teal">{c.factory}</h3>
              <p className="mb-2 font-bold">対応した範囲：{c.scope}</p>
              <p className="mb-4">{c.detail}</p>
              <Link
                href={`/blogs/${encodeURIComponent(c.blog)}`}
                className="mt-auto font-bold text-factory-teal underline underline-offset-4"
              >
                この事例を詳しく見る
              </Link>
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
