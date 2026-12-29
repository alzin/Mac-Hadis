import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const SERVICES = [
  {
    href: "/kaitai-katazuke-c",
    label: "解体・片付け業者様へ",
    title: "現場で出た機械の買取",
    body: "解体工事・遺品整理・不用品回収の現場に残った機械を、処分せずに買い取ります。LINEの写真で概算、ユニック車で現場から引き取り。",
    image: "/images/kaitai-katazuke/demolition-site-machine-pickup.webp",
    alt: "解体現場から買い取った中古機械を、ユニック車で積み込む作業",
    cta: "解体・片付け業者様向けページを見る",
  },
  {
    href: "/factory-service",
    label: "工場の閉鎖・移転に",
    title: "工場整理・閉鎖支援",
    body: "工場の閉鎖・移転・廃業に伴う機械の買取から撤去、清掃までまとめてご相談いただけます。",
    image: "https://mac-hadis.s3.ap-northeast-1.amazonaws.com/facotry-services/Reasons/step1.jpg",
    alt: "工場整理で機械設備を確認する様子",
    cta: "工場整理サービスを見る",
  },
];

/** Links from the home page to the trade-facing service pages. */
const BusinessServices = () => (
  <section aria-labelledby="business-services-heading" className="bg-white px-5 py-[50px] md:px-[50px] md:py-[80px] lg:px-[80px]">
    <h2
      id="business-services-heading"
      className="bg-gradient-to-r from-light-red to-dark-red bg-clip-text text-center font-noto text-[26px] font-black leading-[40px] text-transparent md:text-[40px] md:leading-[60px]"
    >
      業者様・法人様向けのご案内
    </h2>
    <p className="mx-auto mt-3 max-w-2xl text-center font-noto text-sm text-gray-700 md:text-base">
      現場や工場からまとまって出る機械も、ハディズが買い取ります。
    </p>
    <ul className="mx-auto mt-8 grid max-w-5xl gap-5 md:mt-10 md:grid-cols-2 md:gap-8">
      {SERVICES.map((s) => (
        <li key={s.href}>
          <Link
            href={s.href}
            className="group flex h-full flex-col overflow-hidden rounded-lg border-2 border-[#990E1C] bg-white shadow-custom-light transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="(max-width: 768px) 92vw, 480px"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-0 top-0 bg-light-red px-3 py-1 font-noto text-xs font-bold text-white md:text-sm">
                {s.label}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5 font-noto">
              <h3 className="text-xl font-black text-[#990E1C] md:text-2xl">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-800 md:text-[15px]">{s.body}</p>
              <span className="mt-4 inline-flex items-center justify-center gap-1 gradient-red px-4 py-2.5 text-center text-sm font-semibold text-white md:text-base">
                {s.cta}
                <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default BusinessServices;
