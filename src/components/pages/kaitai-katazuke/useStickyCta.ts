import { useEffect, useState } from "react";

/**
 * Shows the fixed bottom CTA bar only between the two button rows: after the hero buttons
 * have scrolled up out of view, and before the contact buttons come into view.
 * So on a short phone the bar never sits over the hero (it used to cover the hero band
 * on a 375×667 screen) and never covers the contact section or the footer.
 */
export const useStickyCta = (heroCtaId: string, contactCtaId: string) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroCtaId);
    const contact = document.getElementById(contactCtaId);
    let frame = 0;
    const update = () => {
      frame = 0;
      const pastHero = hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > window.innerHeight;
      const beforeContact = contact ? contact.getBoundingClientRect().top > window.innerHeight : true;
      setShow(pastHero && beforeContact);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [heroCtaId, contactCtaId]);

  return show;
};
