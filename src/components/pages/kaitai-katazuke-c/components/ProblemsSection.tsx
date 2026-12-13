import Image from "next/image";
import { AlertTriangle } from "lucide-react";

import { KK_IMAGES, cutTop, noBreak } from "../constants";
import { Reveal } from "../../kaitai-katazuke/motion";

const PROBLEMS = [
  "残置物の中に重たい機械があり、処分費がかさむ",
  "古い機械に値段がつくのか、自分では判断できない",
  "自社のトラックや人手では、積み込みができない",
  "工期が決まっていて、早く引き取ってほしい",
  "機械ごとに引取先を探して、電話をかけるのが手間",
];

export const ProblemsSection = () => (
  <section className={`-mt-px bg-kp-pink pb-16 pt-[calc(4vw+3.5rem)] text-kp-brown lg:pb-24 ${cutTop}`}>
    <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <p className="mb-2 font-sans text-sm font-semibold italic tracking-[0.2em] text-kp-red">CHECK</p>
        <h2 className={`mb-9 inline-block -rotate-2 bg-white px-4 py-2 text-2xl font-black leading-snug tracking-[0.04em] text-kp-brown shadow-[4px_4px_0_#E22F01] md:text-[2rem] ${noBreak}`}>
          現場で、こんなこと
          <br className="sm:hidden" />
          ありませんか？
        </h2>
        <ul className="space-y-3">
          {PROBLEMS.map((p, i) => (
            <Reveal
              as="li"
              key={p}
              delay={i * 90}
              className={`flex items-start gap-3 bg-white px-4 py-3.5 text-kp-brown shadow-[0_2px_0_rgba(0,0,0,0.35)] ${
                i % 2 ? "rotate-[0.6deg]" : "-rotate-[0.6deg]"
              }`}
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-kp-red" aria-hidden />
              <span className={`text-[15px] font-bold leading-relaxed md:text-base ${noBreak}`}>{p}</span>
            </Reveal>
          ))}
        </ul>
        <p className={`mt-8 text-lg font-bold leading-relaxed md:text-xl ${noBreak}`}>
          その機械、ハディズに
          <span className="text-kp-red">そのまま売ってください。</span>
          <br />
          査定から積み込み、引き取りまで当社で行います。
        </p>
      </div>

      <figure className="relative">
        <div className="relative aspect-[4/3] overflow-hidden border-2 border-kp-red">
          <Image
            src={KK_IMAGES.clearing}
            alt="片付け現場に残された旋盤の銘板を確認し、買取査定をするスタッフ"
            fill
            sizes="(max-width: 1024px) 90vw, 45vw"
            className="object-cover"
          />
        </div>
        <figcaption className="absolute -bottom-4 left-4 bg-kp-red px-4 py-1.5 text-xs font-bold italic text-white md:text-sm">
          遺品整理・片付けの現場からも
        </figcaption>
      </figure>
    </div>
  </section>
);
