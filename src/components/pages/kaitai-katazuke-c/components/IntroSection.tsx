import { noBreak } from "../constants";
import { CountUp, Reveal } from "../../kaitai-katazuke/motion";

const FACTS = [
  { value: 25, unit: "年以上", label: "機械買取の実績" },
  { value: 0, unit: "円", label: "出張費・査定料" },
  { value: "日程", unit: "調整OK", label: "ご都合に合わせて伺います" },
];

/** DESIGN.md「導入」: black ground, a thin and wide display heading, long white copy. */
export const IntroSection = () => (
  <section className="bg-kp-beige py-16 text-kp-brown lg:py-24">
    <div className="mx-auto max-w-4xl px-5 text-center">
      <p className="mb-3 text-lg italic tracking-[0.08em] text-kp-brown/90 md:text-2xl">処分費の見直しは、ここから</p>
      <h2 className={`mb-10 text-[2.6rem] font-light italic leading-tight tracking-[0.08em] md:text-[3.25rem] lg:text-[3.5rem] ${noBreak}`}>
        「捨てる」を
        <br className="sm:hidden" />
        「売る」へ。
      </h2>

      <Reveal className={`space-y-5 mx-auto max-w-3xl text-left text-[15px] font-medium leading-[1.95] tracking-[0.02em] text-kp-brown/90 md:text-base ${noBreak}`}>
        <p>
          解体や片付けの現場には、コンプレッサーや発電機、溶接機、旋盤といった機械が残されていることが少なくありません。産業廃棄物として出せば、運搬費と処分費がかかります。
        </p>
        <p>
          けれど、中古機械としてまだ値段がつくものも多くあります。ハディズは埼玉県狭山市の機械・工具の買取専門店で、25年以上この仕事を続けてきました。現場から出た機械を1台ずつ査定し、ユニック車で引き取ります。
        </p>
        <p className="font-bold text-kp-brown">
          これまで処分費を払っていた機械が、
          <span className="text-kp-red">売上の一部</span>になります。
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
