import { MessageCircle, Truck, Wrench } from "lucide-react";

import { Reveal } from "../../kaitai-katazuke/motion";

const BADGES = [
  { icon: MessageCircle, top: "LINEの写真査定は", big: "即日", unit: "" },
  { icon: Truck, top: "出張費・査定料", big: "0", unit: "円" },
  { icon: Wrench, top: "メーカー・種類を問わず", big: "全機種", unit: "OK" },
];

/** Three big promises right under the hero (pattern from the 出張買取 LPs studied). */
export const PromiseBadges = () => (
  <section aria-label="ハディズの3つのお約束" className="relative bg-kp-beige pb-14">
    {/* Hazard stripe */}
    <div aria-hidden className="h-3 bg-[repeating-linear-gradient(-45deg,#FEF283_0_14px,#E22F01_14px_28px)]" />
    <ul className="mx-auto -mt-px grid max-w-6xl gap-3 px-5 pt-10 sm:grid-cols-3 md:gap-5">
      {BADGES.map(({ icon: Icon, top, big, unit }, i) => (
        <Reveal
          as="li"
          key={top}
          delay={i * 120}
          className="relative flex items-center gap-4 border-2 border-kp-red bg-kp-pink px-5 py-5 sm:flex-col sm:gap-2 sm:px-3 sm:py-7 sm:text-center"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-kp-red text-white sm:h-16 sm:w-16">
            <Icon className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden />
          </span>
          <div>
            <p className="text-sm font-bold text-kp-brown/85 md:text-base">{top}</p>
            <p data-jp className="font-black italic leading-none text-kp-brown">
              <span className="inline-block text-[1.75rem] text-kp-red min-[360px]:text-[2rem] md:text-[2.6rem]">{big}</span>
              {unit && <span className="ml-1 inline-block text-xl md:text-2xl">{unit}</span>}
            </p>
          </div>
        </Reveal>
      ))}
    </ul>
  </section>
);
