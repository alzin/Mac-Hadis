import { KK_CTA_IDS } from "../constants";
import { useStickyCta } from "../../kaitai-katazuke/useStickyCta";
import { KkCtaButtons } from "./KkCtaButtons";

/** Fixed bottom bar (DESIGN.md sticky-footer-cta). Shown only between the hero buttons and the contact buttons. */
export const StickyContactBar = () => {
  const show = useStickyCta(KK_CTA_IDS.hero, KK_CTA_IDS.contact);

  return (
    <aside
      aria-label="お問い合わせ"
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-30 border-t-4 border-kp-red bg-kp-beige/95 px-3 py-2.5 backdrop-blur transition-all duration-300 motion-reduce:transition-none sm:py-3 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-4">
        <p className="hidden shrink-0 text-sm font-bold italic leading-tight text-kp-brown lg:block">
          鉄屑か売れるか、
          <br />
          <span className="text-kp-red">LINEで即日査定</span>
        </p>
        <KkCtaButtons position="sticky" size="sm" className="w-full lg:w-auto" />
      </div>
    </aside>
  );
};
