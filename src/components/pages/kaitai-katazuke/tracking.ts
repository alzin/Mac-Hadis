/** Where on the page a phone / LINE link sits. Sent to GTM with every click. */
export type CtaPosition = "hero" | "check" | "items" | "contact" | "sticky" | "header";

/**
 * Pushes line_click / tel_click with its position to the GTM data layer. GTM forwards them to GA4
 * and Google Ads (the tags themselves are set up in the GTM container, not here).
 */
export const trackCta = (event: "line_click" | "tel_click", position: CtaPosition) => {
  const w = window as typeof window & { dataLayer?: object[] };
  (w.dataLayer ??= []).push({ event, position });
};
