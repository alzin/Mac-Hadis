import { noBreak } from "../constants";
import { Reveal } from "../../kaitai-katazuke/motion";

const STEPS = [
  { step: "LINEで写真を送る", w: "w-[46%]" },
  { step: "売れるかどうかと概算の金額をご連絡", w: "w-[74%]" },
  { step: "ご都合のよい日に現場で引取・お支払い", w: "w-full" },
];

/** From sending a photo to pickup, as arrow-shaped speed bars (DESIGN.md speed-arrow-bar). */
export const StepsSection = () => (
  <section className="bg-kp-beige py-16 text-kp-brown lg:py-24">
    <div className="mx-auto max-w-4xl px-5">
      <p className="mb-2 text-center font-sans text-sm font-semibold italic tracking-[0.2em] text-kp-red">STEP</p>
      <h2 className={`mb-10 text-center text-2xl font-black italic tracking-[0.06em] md:text-[2rem] ${noBreak}`}>
        <span className="inline-block">写真を送ってから、</span>
        <span className="inline-block">引き取りまで</span>
      </h2>

      <ol className="space-y-3">
        {STEPS.map((b, i) => (
          <Reveal
            as="li"
            key={b.step}
            delay={i * 200}
            className={`${b.w} flex min-w-[15rem] items-center gap-3 bg-white py-3 pl-4 pr-10 text-kp-brown [clip-path:polygon(0_0,calc(100%-1.75rem)_0,100%_50%,calc(100%-1.75rem)_100%,0_100%)]`}
          >
            <span className="shrink-0 font-sans text-2xl font-semibold italic text-kp-red">0{i + 1}</span>
            <span className={`text-sm font-bold md:text-base ${noBreak}`}>{b.step}</span>
          </Reveal>
        ))}
      </ol>
      <p className="pt-5 text-[11px] leading-relaxed text-kp-brown/70 md:text-xs">
        ※ 出張買取は関東近郊が対象です。機種・数量・場所により、お伺いまでの日数は変わります。
        <br />※ 査定の結果、値段がつかない機械もあります。その場合もはっきりお伝えします。
      </p>
    </div>
  </section>
);
