import { useEffect, useState } from "react";

import companyProfile from "@/content/home/CompanyProfile.json";

const LICENSE = companyProfile.find((row) => row.title === "古物商登録")?.info;

export const ReasonsSection = () => {
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const observerOptions: IntersectionObserverInit = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("data-animate");
          if (id) setIsVisible((prev) => ({ ...prev, [id]: true }));
        }
      });
    }, observerOptions);

    const elementsToObserve = document.querySelectorAll("[data-animate]");
    elementsToObserve.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const strengths = [
    {
      title: "1. 一括対応で手間削減",
      content:
        "買取・撤去・清掃まですべて当社で対応。（不用品の回収は行っておりません）",
    },
    {
      title: "2. コスト最適化",
      content:
        "買取可能な設備は適正価格で買取し、処分費用から相殺。トータルコストを削減します。",
    },
    {
      title: "3. 豊富な実績",
      content:
        "創業以来、様々な工場整理を手がけ、あらゆる業種・規模に対応してきました。",
      link: { href: "#cases", label: "実際の事例を見る" },
    },
    {
      title: "4. 柔軟な対応力",
      content:
        "営業中の部分撤去 / 段階的な撤去 / 緊急対応。ご相談から現地調査まで最短翌日（地域や状況によります）。",
    },
    {
      title: "5. 安全・安心の作業",
      content: "安全管理の徹底 / 守秘義務契約",
    },
    {
      title: "6. 搬出困難な場所も対応",
      content: "2階、道幅が狭い、段差があるなど、搬出が難しい場所でも対応可能",
    },
  ];
  return (
    <section id="reasons" className="scroll-mt-16 bg-gray-100 py-20 lg:scroll-mt-20">
      <div className="fs-container max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-factory-teal">
            ハディズの強み
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {strengths.map((strength, index) => (
            <div
              key={index}
              data-animate={`strength-${index}`}
              className={`bg-white p-8 rounded-lg relative border-l-4 transition-all duration-700 ${isVisible[`strength-${index}`]
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-5"
                } border-factory-sky`}
            >
              <h3 className="text-xl font-bold mb-3 text-factory-teal">
                {strength.title}
              </h3>
              <p>{strength.content}</p>
              {strength.link && (
                <a
                  href={strength.link.href}
                  className="mt-3 inline-block font-bold text-factory-teal underline underline-offset-4"
                >
                  {strength.link.label}
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="text-white p-8 rounded-lg text-center bg-factory-sky mb-6">
          <h3 className="text-2xl font-bold mb-4">無料サービス</h3>
          <p className="text-xl">現地調査・見積もり / 買取査定</p>
        </div>

        {LICENSE && (
          <p className="text-center text-gray-700">
            古物商許可：<span className="inline-block">{LICENSE}</span>
          </p>
        )}
      </div>
    </section>
  );
};
