import { useEffect, useState } from "react";

import { KK_CTA_IDS } from "../constants";
import { KkCtaButtons } from "./KkCtaButtons";

/** Fixed bottom bar (DESIGN.md sticky-footer-cta). Hidden while the hero or contact buttons are on screen. */
export const StickyContactBar = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = Object.values(KK_CTA_IDS)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) {
      setShow(true);
      return;
    }
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setShow(visible.size === 0);
    });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="お問い合わせ"
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-30 border-t-4 border-kk-orange bg-kk-black/95 px-3 py-2.5 backdrop-blur transition-all duration-300 motion-reduce:transition-none sm:py-3 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-4">
        <p className="hidden shrink-0 text-sm font-bold italic leading-tight text-white lg:block">
          現場の機械、
          <br />
          <span className="text-kk-orange">無料で査定します</span>
        </p>
        <KkCtaButtons size="sm" className="w-full lg:w-auto" />
      </div>
    </aside>
  );
};
