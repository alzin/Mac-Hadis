import Image from "next/image";

import { FACTORY_CTA_IDS } from "../factory-service/constants";
import { FactoryCtaButtons } from "../factory-service/components/FactoryCtaButtons";
import { Tbd } from "./Tbd";

// The step pictures of the main page's 買取の流れ. Step 2 has none there, so it is AI-generated.
const HOME_STEPS =
  "https://mac-hadis.s3.ap-northeast-1.amazonaws.com/home-page/on-site-purchase-section";

export const ProcessSection = () => {
  const processSteps = [
    {
      title: "STEP 1: お問い合わせ・ご相談",
      image: `${HOME_STEPS}/お問い合わせ.png`,
      alt: "LINE・電話・メール・パソコンのアイコン",
      content:
        "まずはお電話またはメール、LINE等からご相談ください。機械設備・処分品等の写真をお送りいただけるとスムーズです。",
    },
    {
      title: "STEP 2: 現地調査・買取査定",
      image: "/images/factory-service/site-survey.webp",
      alt: "機械を確認しながら記録する査定スタッフのイラスト",
      content:
        "専門スタッフが現地にお伺いし、現地の確認と機械設備や在庫品の査定を行います。",
    },
    {
      title: "STEP 3: お見積もり",
      image: `${HOME_STEPS}/お見積もり.jpeg`,
      alt: "見積書と電卓のイラスト",
      content: "お見積もりを作成します。",
    },
    {
      title: "STEP 4: ご契約・スケジュール調整",
      image: `${HOME_STEPS}/日程調整.jpg`,
      alt: "カレンダーと時計のイラスト",
      content:
        "ご納得いただけましたら、お客様のご都合に合わせて作業日程を決定します。",
    },
    {
      title: "STEP 5: 撤去・搬出作業",
      image: `${HOME_STEPS}/ご訪問・取引成立.jpg`,
      alt: "クレーン付きトラックで荷物を積み込むイラスト",
      content: "安全を最優先に、計画的に撤去・搬出作業を実施します。",
    },
    {
      title: "STEP 6: 完了確認・お支払い",
      image: `${HOME_STEPS}/代金のお振込.jpeg`,
      alt: "お金の袋のイラスト",
      content: "お客様立会いのもと完了確認を行い、精算させていただきます。",
    },
  ];
  return (
    <section id="process" className="scroll-mt-16 bg-white py-20 lg:scroll-mt-20">
      <div className="fs-container max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-factory-teal">作業の流れ</h2>
        </div>

        <div className="relative py-10">
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-factory-yellow md:-translate-x-1/2"></div>

          {processSteps.map((step, index) => (
            <div key={index} className="relative mb-12 flex items-center">
              <div
                className={`w-full md:w-5/12 ${
                  index % 2 === 0
                    ? "md:text-right md:pr-8"
                    : "md:ml-auto md:pl-8"
                }`}
              >
                <div className="bg-white border-2 rounded-lg p-6 md:p-8 shadow-md ml-12 md:ml-0 border-factory-yellow">
                  <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-md bg-white">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      // Staging's login blocks the image optimizer from reading local files
                      unoptimized={step.image.startsWith("/")}
                      sizes="(max-width: 768px) 85vw, 400px"
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-factory-teal">
                    {step.title}
                  </h3>
                  <p>{step.content}</p>
                  <p className="mt-3">
                    <Tbd>目安の日数</Tbd>
                  </p>
                </div>
              </div>

              <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-10 h-10 text-white rounded-full flex items-center justify-center font-bold z-10 bg-factory-sky">
                {index + 1}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-factory-teal p-6 md:p-8">
          <FactoryCtaButtons
            id={FACTORY_CTA_IDS.process}
            className="sm:justify-center"
          />
        </div>
      </div>
    </section>
  );
};
