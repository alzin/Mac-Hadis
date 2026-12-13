import { noBreak } from "../constants";
import { Reveal } from "../../kaitai-katazuke/motion";

const STEPS = [
  { title: "写真を送る", body: "LINE・メール・お電話でご連絡ください。機械の全体と銘板の写真があればスムーズです。" },
  { title: "お見積もりのご連絡", body: "写真をもとに、買取できるかどうかとおおよその金額をお伝えします。" },
  { title: "引取日の調整", body: "工期や解体の段取りに合わせて、お伺いする日時を決めます。" },
  { title: "引取・お支払い", body: "当社スタッフが現場で確認し、積み込みます。お支払いは現金・お振込など、ご希望の方法で承ります。" },
];

export const FlowSection = () => (
  <section id="kk-flow" className="scroll-mt-16 bg-kp-beige py-16 text-kp-brown lg:scroll-mt-20 lg:py-24">
    <div className="mx-auto max-w-6xl px-5">
      <p className="mb-2 text-center font-sans text-sm font-semibold italic tracking-[0.2em] text-kp-red">FLOW</p>
      <h2 className={`mb-10 text-center text-2xl font-black italic tracking-[0.06em] md:text-[2rem] ${noBreak}`}>
        機械買取の流れ
      </h2>
      <ol className="grid gap-3 md:grid-cols-4 md:gap-0">
        {STEPS.map((s, i) => (
          <Reveal
            as="li"
            key={s.title}
            delay={i * 120}
            className={`relative bg-kp-pink p-5 md:pr-10 md:[clip-path:polygon(0_0,calc(100%-1.25rem)_0,100%_50%,calc(100%-1.25rem)_100%,0_100%)] ${
              i % 2 ? "md:bg-[#FFE6DF]" : ""
            }`}
          >
            <span className="font-sans text-4xl font-semibold italic text-kp-red">0{i + 1}</span>
            <h3 className="mb-2 mt-1 text-lg font-black italic">{s.title}</h3>
            <p className="text-sm leading-relaxed text-kp-brown/85 [word-break:auto-phrase]">{s.body}</p>
          </Reveal>
        ))}
      </ol>
      <p className="mt-5 text-[11px] text-kp-brown/70 md:text-xs">
        ※ 機械の買取には古物営業法に基づき、身分証明書のご提示をお願いしています。出張費・査定料は0円です。
      </p>
    </div>
  </section>
);
