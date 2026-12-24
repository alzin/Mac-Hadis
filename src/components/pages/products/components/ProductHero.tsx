import { appraisalSubtitle, buybackTitle } from "@/utils/seo";
import Image from "next/image";
import KeepTogether from "@/components/common/KeepTogether";

interface IProductHeroProps {
  productTitle: string;
  category?: string;
  seoSubtitle?: string;
}

const ProductHero = ({ productTitle, category, seoSubtitle }: IProductHeroProps) => {
  const heroTitle = buybackTitle(productTitle);
  const subtitle = seoSubtitle?.trim() || appraisalSubtitle(category);

  return (
    <section className="relative px-4 py-8 w-full min-h-[510px] lg:min-h-[640px] 2xl:min-h-[calc(100vh-64px)] flex items-center sm:bg-right-top overflow-hidden">
      <div className="absolute -z-10 inset-0">
        <Image
          src={"https://mac-hadis.s3.ap-northeast-1.amazonaws.com/products/product-hero.jpg"}
          alt="category hero"
          sizes="100vw" 
          quality={85} // 100 is too heavy. 85 is standard for high quality.
          priority // Critical for LCP
          fetchPriority="high"
          fill
          className="object-cover object-[75%] lg:object-center"
        />
      </div>
      <div className="w-full lg:w-[65%] p-3 lg:p-10 lg:ml-[5%] space-y-2 lg:space-y-4 bg-[#ffffffbf] text-[#B81122]">
        <h1 className="text-[32px] leading-[36px] lg:text-[65px] lg:leading-[90px] font-bold text-left lg:text-center">
          {heroTitle.split("\n").map((item, index) => (
            <span className=" block" key={index}>
              {item}
            </span>
          ))}
        </h1>
        <p className="text-[24px] leading-[36px] lg:text-[48px] lg:leading-[1.5] font-semibold text-left lg:text-center">
          <KeepTogether text={subtitle} phrases={["ハディズへ"]} />
        </p>

        <div className="flex w-full items-start xl:items-center justify-center gap-2 flex-col lg:flex-row text-white flex-wrap">
          <h2 className="flex gap-1 items-center justify-center w-[165px] h-[66px] lg:w-[276px] lg:h-[102px] gradient-red rounded-lg font-black lg:text-[32px] text-xl">
            <span className="text-[18px] lg:text-[28px]">創業</span>
            <span className="text-[44px] lg:text-[100px]">25</span>
            <span className="mt-auto pb-2 text-[18px] lg:text-[28px]">
              年以上
            </span>
          </h2>
          <h2 className="flex gap-1 lg:gap-2 items-center justify-center w-[165px] h-[66px] lg:w-[276px] lg:h-[102px] gradient-red rounded-lg font-black lg:text-[32px] text-xl">
            <span className="flex items-center justify-center flex-col gap-1 lg:gap-2">
              <span>出張費</span>
              <span>査定費</span>
            </span>
            <span className="text-[46px] lg:text-[100px]">0</span>
            <span className="mt-auto pb-2">円</span>
          </h2>
          <h2 className="flex items-center justify-center w-[165px] h-[66px] lg:w-[276px] lg:h-[102px] gradient-red rounded-lg font-black text-3xl lg:text-[50px]">
            全国対応
          </h2>
        </div>
      </div>
    </section>
  );
};

export default ProductHero;
