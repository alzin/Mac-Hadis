/**
 * Landing pages that restyle the shared header, mobile drawer and footer to match their own design.
 * Every other page uses the default brand red.
 */
export type SiteTheme = "default" | "factory" | "kaitai" | "kaitaiPop" | "kaitaiC";

export const getSiteTheme = (pathname: string | null): SiteTheme => {
  if (pathname?.startsWith("/factory-service")) return "factory";
  if (pathname?.startsWith("/kaitai-katazuke-b")) return "kaitaiPop";
  // Version C: A's layout in B's colours
  if (pathname?.startsWith("/kaitai-katazuke-c")) return "kaitaiC";
  if (pathname?.startsWith("/kaitai-katazuke")) return "kaitai";
  return "default";
};

/** Pages that use the teal "factory" theme in the shared header/footer instead of the brand red. */
export const isFactoryThemePath = (pathname: string | null) => getSiteTheme(pathname) === "factory";
