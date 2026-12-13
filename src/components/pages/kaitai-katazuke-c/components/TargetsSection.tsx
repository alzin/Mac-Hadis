import { Building2, HardHat, Home, PackageOpen } from "lucide-react";

import Link from "next/link";

import { cutBoth, noBreak } from "../constants";
import { Reveal } from "../../kaitai-katazuke/motion";

const TARGETS = [
  {
    icon: HardHat,
    title: "解体工事業者様",
    body: "工場・倉庫・作業場の解体で残された機械や設備。重機が入る前の残置物整理の段階からご相談いただけます。",
  },
  {
    icon: Home,
    title: "遺品整理・生前整理業者様",
    body: "ご自宅の作業場や車庫に残された旋盤、溶接機、電動工具など。ご遺族様への買取金額のご提示にも使えます。",
  },
  {
    icon: PackageOpen,
    title: "不用品回収・片付け業者様",
    body: "回収品の中に機械や工具が混ざっていたら、処分に回す前に写真を見せてください。",
  },
  {
    icon: Building2,
    title: "原状回復・内装解体業者様",
    body: "テナント退去や事業所の閉鎖で出たコンプレッサー、作業台、工作機械など。",
  },
];

export const TargetsSection = () => (
  <section className={`-my-px bg-kp-pink py-[calc(4vw+3.5rem)] text-kp-brown ${cutBoth}`}>
    <div className="mx-auto max-w-6xl px-5">
      <p className="mb-2 text-center font-sans text-sm font-semibold italic tracking-[0.2em] text-kp-red">FOR</p>
      <h2 className={`mb-10 text-center text-2xl font-black italic tracking-[0.06em] md:text-[2rem] ${noBreak}`}>
        <span className="inline-block">こんな業者様からの</span>
        <span className="inline-block">ご相談を</span>
        <span className="inline-block">お待ちしています</span>
      </h2>
      <ul className="grid gap-4 md:grid-cols-2">
        {TARGETS.map(({ icon: Icon, title, body }, i) => (
          <Reveal as="li" key={title} delay={(i % 2) * 120} className="flex gap-4 bg-kp-beige p-5 md:p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-kp-red text-white">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <h3 className="mb-1.5 text-lg font-black italic">{title}</h3>
              <p className={`text-sm leading-relaxed text-kp-brown/85 md:text-[15px] ${noBreak}`}>{body}</p>
            </div>
          </Reveal>
        ))}
      </ul>
      <div className="mt-8 flex flex-col items-center gap-3 border-2 border-dashed border-kp-red bg-kp-beige/50 px-5 py-6 text-center md:flex-row md:text-left">
        <span className="shrink-0 -skew-x-12 bg-kp-red px-4 py-1 text-sm font-black text-white">
          <span className="block skew-x-12">遺品整理・片付け業者様へ</span>
        </span>
        <p className={`text-[15px] font-bold leading-relaxed md:text-lg ${noBreak}`}>
          ご依頼主へのお見積りから、機械の<span className="text-kp-red">買取額を差し引いて</span>ご提案できます。
          総額が下がるので、相見積りでも選ばれやすくなります。
        </p>
      </div>
      <p className="mt-6 text-center text-[11px] text-kp-brown/70 md:text-xs">
        ※ ハディズは機械・工具の買取専門店です。家具・家電・一般ごみの回収はしていません。
      </p>
      <p className={`mt-3 text-center text-sm text-kp-brown/85 ${noBreak}`}>
        工場や倉庫を丸ごと閉める場合は、
        <Link href="/factory-service" className="font-bold text-kp-red underline underline-offset-4">
          工場整理・閉鎖支援サービス
        </Link>
        もご覧ください。
      </p>
    </div>
  </section>
);
