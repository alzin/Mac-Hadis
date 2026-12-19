import navbarLinksData from "@/content/home/navbarLinks.json";
import { getSiteTheme } from "@/utils/theme";

export interface INavItem {
  id: string;
  label: string;
  href: string;
}

// The factory-service page is its own landing page: its menu scrolls to its own
// sections instead of sending visitors to the home page's anchors.
const FACTORY_NAV_ITEMS: INavItem[] = [
  { id: "f1", label: "選ばれる理由", href: "#reasons" },
  { id: "f2", label: "サービス内容", href: "#services" },
  { id: "f3", label: "作業の流れ", href: "#process" },
  { id: "f4", label: "対応エリア", href: "#area" },
  { id: "f5", label: "よくあるご質問", href: "#faq" },
  { id: "f6", label: "機械・工具買取", href: "/" },
];

const FACTORY_NAV_BUTTONS: INavItem[] = [
  { id: "f1", label: "お問い合わせ", href: "#factory-contact" },
];

// The two 解体・片付け pages are landing pages too: their menus scroll to their own sections.
const KAITAI_NAV_ITEMS: INavItem[] = [
  { id: "k1", label: "選ばれる理由", href: "#kk-points" },
  { id: "k2", label: "買い取る機械", href: "#kk-items" },
  { id: "k3", label: "買取の流れ", href: "#kk-flow" },
  { id: "k4", label: "サービス概要", href: "#kk-summary" },
  { id: "k5", label: "よくあるご質問", href: "#kk-faq" },
  { id: "k6", label: "機械・工具買取", href: "/" },
];

const KAITAI_POP_NAV_ITEMS: INavItem[] = [
  { id: "p1", label: "選ばれる理由", href: "#kp-points" },
  { id: "p2", label: "買い取る機械", href: "#kp-items" },
  { id: "p3", label: "買取の流れ", href: "#kp-flow" },
  { id: "p4", label: "サービス概要", href: "#kp-summary" },
  { id: "p5", label: "よくある質問", href: "#kp-faq" },
  { id: "p6", label: "機械・工具買取", href: "/" },
];

// On a blog page the company profile section is rendered inline, so its
// nav links should scroll to that section instead of navigating home.
export const resolveNavItems = (pathname: string): INavItem[] => {
  const theme = getSiteTheme(pathname);
  if (theme === "factory") return FACTORY_NAV_ITEMS;
  if (theme === "kaitai" || theme === "kaitaiC") return KAITAI_NAV_ITEMS;
  if (theme === "kaitaiPop") return KAITAI_POP_NAV_ITEMS;

  const isBlogPage = pathname.startsWith("/blogs/");
  return navbarLinksData.navbarItems.map((item) =>
    isBlogPage && item.href === "/#company-profile"
      ? { ...item, href: "#company-profile" }
      : item,
  );
};

/** Header / footer call-to-action buttons (お問い合わせ). */
export const resolveNavButtons = (pathname: string): INavItem[] => {
  const theme = getSiteTheme(pathname);
  if (theme === "factory") return FACTORY_NAV_BUTTONS;
  if (theme === "kaitai" || theme === "kaitaiC") return [{ id: "k1", label: "無料査定・お問い合わせ", href: "#kk-contact" }];
  if (theme === "kaitaiPop") return [{ id: "p1", label: "無料査定はこちら", href: "#kp-contact" }];
  return navbarLinksData.navbarBtns;
};
