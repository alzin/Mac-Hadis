import { Dela_Gothic_One } from "next/font/google";

import { Company, Compare, FinalCta, Flow, ForWho, Heavy, Hero, Items, Points, Problems, Why } from "./sections";
import { Faq, StickyBar } from "./rest";

// Display face from DESIGN.md (xd-e513164e). Loaded only on this page.
const dela = Dela_Gothic_One({ weight: "400", subsets: ["latin"], display: "swap", preload: false });

/**
 * 解体業者・片付け業者様向け 機械買取 — version B (pop 出張買取 style).
 * Design system: docs/design/kaitai-katazuke-b/DESIGN.md (designmark xd-e513164e).
 */
export const Index = () => {
  const display = `${dela.className} font-normal`;
  return (
    <div className="jp-root overflow-x-clip bg-kp-beige font-noto text-kp-brown">
      <Hero display={display} />
      <Problems display={display} />
      <Compare />
      <ForWho />
      <Why display={display} />
      <Items />
      <Heavy display={display} />
      <Points />
      <Flow />
      <Company />
      <Faq />
      <FinalCta display={display} />
      <StickyBar />
    </div>
  );
};
