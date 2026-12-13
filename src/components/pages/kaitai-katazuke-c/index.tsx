import { Dela_Gothic_One } from "next/font/google";

import { Company, Compare, FinalCta, Flow, ForWho, Heavy, Hero, Items, Points, Problems, Why } from "./sections";
import { Faq, StickyBar } from "./rest";

// Display face from version B's DESIGN.md (xd-e513164e). Loaded only on this page.
const dela = Dela_Gothic_One({ weight: "400", subsets: ["latin"], display: "swap", preload: false });

/**
 * 解体業者・片付け業者様向け 機械買取 — version C.
 * Version B's page (content, sizes, layout) with version A's colours: black and charcoal grounds,
 * orange accents, ink text on orange (docs/design/kaitai-katazuke/DESIGN.md, `kk` tokens).
 * Section ids use A's kk-* names, so the shared header in A's theme scrolls to them.
 */
export const Index = () => {
  const display = `${dela.className} font-normal`;
  return (
    <div className="jp-root overflow-x-clip bg-kk-black font-noto text-white">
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
