import { Dela_Gothic_One } from "next/font/google";

import { StickyBar } from "../kaitai-katazuke-b/rest";
import { Compare, Hero, Intro, Points, Problems, Promises } from "./top";
import { Conclusion, Contact, Faq, Flow, Records, Summary, Targets } from "./bottom";

// Display face from version B's DESIGN.md (xd-e513164e). Loaded only on this page.
const dela = Dela_Gothic_One({ weight: "400", subsets: ["latin"], display: "swap", preload: false });

/**
 * 解体業者・片付け業者様向け 機械買取 — version C.
 * Content and section order of version A (/kaitai-katazuke), drawn in version B's design
 * (docs/design/kaitai-katazuke-b/DESIGN.md, designmark xd-e513164e, `kp` tokens).
 * Section ids reuse B's kp-* names, so the shared header menu and sticky bar work unchanged.
 */
export const Index = () => {
  const display = `${dela.className} font-normal`;
  return (
    <div className="jp-root overflow-x-clip bg-kp-beige font-noto text-kp-brown">
      <Hero display={display} />
      <Promises />
      <Intro display={display} />
      <Problems display={display} />
      <Compare />
      <Points />
      <Records />
      <Targets />
      <Flow />
      <Conclusion display={display} />
      <Summary />
      <Faq />
      <Contact display={display} />
      <StickyBar />
    </div>
  );
};
