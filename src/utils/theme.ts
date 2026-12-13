/**
 * Landing pages that restyle the shared header, mobile drawer and footer to match their own design.
 * Every other page uses the default brand red.
 */
export type SiteTheme = "default" | "factory" | "kaitai" | "kaitaiPop";

export const getSiteTheme = (pathname: string | null): SiteTheme => {
  if (pathname?.startsWith("/factory-service")) return "factory";
  // Version C carries A's content in B's design, so it uses B's header, drawer and footer.
  if (pathname?.startsWith("/kaitai-katazuke-b") || pathname?.startsWith("/kaitai-katazuke-c")) return "kaitaiPop";
  if (pathname?.startsWith("/kaitai-katazuke")) return "kaitai";
  return "default";
};

/** Pages that use the teal "factory" theme in the shared header/footer instead of the brand red. */
export const isFactoryThemePath = (pathname: string | null) => getSiteTheme(pathname) === "factory";
