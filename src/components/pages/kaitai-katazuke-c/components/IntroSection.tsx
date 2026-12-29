import { noBreak } from "../constants";
import { CountUp, Reveal } from "../../kaitai-katazuke/motion";

const FACTS = [
  { value: 25, unit: "年以上", label: "機械買取の実績" },
  { value: 0, unit: "円", label: "出張費・査定料" },
  { value: "即日", unit: "", label: "LINEの写真査定" },
];

/** DESIGN.md「導入」: black ground, a thin and wide display heading, long white copy. */
export const IntroSection = () => (
  <section className="bg-kp-beige py-16 text-kp-brown lg:py-24">
    <div className="mx-auto max-w-4xl px-5 text-center">
      <p className="mb-3 text-lg italic tracking-[0.08em] text-kp-brown/90 md:text-2xl">鉄屑か、売れるか</p>
      <h2 className={`mb-10 text-[1.75rem] font-light italic leading-snug tracking-[0.06em] md:text-[2.6rem] lg:text-[2.75rem] ${noBreak}`}>
        <span className="inline-block">動かない・</span>
        <span className="inline-block">壊れている機械でも、</span>
        <br />
        <span className="inline-block">売れる可能性が</span>
        <span className="inline-block">あります。</span>
      </h2>

      <Reveal className={`space-y-5 mx-auto max-w-3xl text-left text-[15px] font-medium leading-[1.95] tracking-[0.02em] text-kp-brown/90 md:text-base ${noBreak}`}>
        <p>
          解体や片付けの現場に残ったコンプレッサーや発電機、溶接機、旋盤などは、古くても、動かなくても、壊れていても値段がつくことがあります。鉄屑かどうかを決める前に、一回写真をLINEで送ってください。売れるかどうかと概算の金額をお伝えします。
        </p>
        <p>
          ハディズは埼玉県狭山市の機械・工具の買取専門店で、25年以上この仕事を続けてきました。現場から出た機械を1台ずつ査定し、ユニック車で引き取ります。
        </p>
      </Reveal>

      <dl className="mt-12 grid grid-cols-3 border-y border-kp-brown/15">
        {FACTS.map((f) => (
          <div key={f.label} className="flex flex-col-reverse border-r border-kp-brown/15 px-1 py-5 last:border-r-0">
            <dt className="mt-1 text-[11px] text-kp-brown/70 md:text-sm">{f.label}</dt>
            <dd className="whitespace-nowrap font-sans text-2xl font-semibold italic text-kp-red min-[360px]:text-3xl md:text-5xl">
              {typeof f.value === "number" ? <CountUp value={f.value} /> : f.value}
              <span className="ml-0.5 font-noto text-sm font-bold not-italic text-kp-brown md:text-lg">{f.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
