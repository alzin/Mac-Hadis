"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, memo, useCallback } from "react";
import { CircleArrowRight, Menu, X } from "lucide-react";
import { resolveNavButtons, resolveNavItems, type INavItem } from "@/utils/navItems";
import { getSiteTheme, type SiteTheme } from "@/utils/theme";

import ContactDetails from "@/content/home/ContactDetails.json";

import ContactBtn from "@/components/pages/home/components/ContactBtn";
import { FactoryCtaButtons } from "@/components/pages/factory-service/components/FactoryCtaButtons";
import { KkCtaButtons } from "@/components/pages/kaitai-katazuke/components/KkCtaButtons";
import { TripleButtons } from "@/components/pages/kaitai-katazuke-b/parts";
import { KkCtaButtons as KcCtaButtons } from "@/components/pages/kaitai-katazuke-c/components/KkCtaButtons";

/** Header colours per page theme. "default" and "factory" are unchanged from before. */
const STYLES: Record<
  SiteTheme,
  { header: string; nav: string; link: string; btn: string; burger: string; drawer: string; drawerList: string }
> = {
  default: {
    header: "bg-white",
    nav: "text-[#B81122]",
    link: "hover:opacity-80",
    btn: "rounded bg-[#B81122] text-white hover:bg-[#a00f1e]",
    burger: "text-[#B81122]",
    drawer: "bg-white",
    drawerList: "text-[#111111]",
  },
  factory: {
    header: "bg-white border-b-[3px] border-factory-teal",
    nav: "text-factory-teal",
    link: "underline-offset-8 decoration-factory-yellow decoration-[3px] hover:underline",
    btn: "rounded bg-factory-teal text-white hover:bg-[#0b2f3d]",
    burger: "text-factory-teal",
    drawer: "bg-white",
    drawerList: "text-[#111111]",
  },
  // /kaitai-katazuke: black ground, orange accents, square corners, italic (DESIGN.md xd-17de6e25)
  kaitai: {
    header: "bg-kk-black border-b-[3px] border-kk-orange",
    nav: "text-white italic",
    link: "underline-offset-8 decoration-kk-orange decoration-[3px] hover:underline hover:text-kk-orange",
    btn: "bg-kk-cta text-kk-ink italic hover:brightness-110",
    burger: "text-kk-orange",
    drawer: "bg-kk-black",
    drawerList: "text-white italic divide-y divide-white/15 [&>li]:w-full [&>li]:pt-4 !gap-4",
  },
  // /kaitai-katazuke-b: pop 出張買取 style, brown text, red accents, rounded (DESIGN.md xd-e513164e)
  kaitaiPop: {
    header: "bg-white border-b-4 border-kp-red",
    nav: "text-kp-brown",
    link: "underline-offset-8 decoration-kp-red decoration-[3px] hover:underline hover:text-kp-red",
    btn: "rounded-full bg-kp-red text-white shadow-[0_3px_0_#9c2000] hover:brightness-110",
    burger: "text-kp-red",
    drawer: "bg-kp-beige",
    drawerList: "text-kp-brown !gap-3 [&>li]:w-full [&>li]:rounded [&>li]:bg-white [&>li]:px-4 [&>li]:py-3 [&>li]:shadow-[0_2px_6px_rgba(0,0,0,0.08)]",
  },
  // /kaitai-katazuke-c: version A's header shapes (square, italic) in version B's colours
  kaitaiC: {
    header: "bg-white border-b-[3px] border-kp-red",
    nav: "text-kp-brown italic",
    link: "underline-offset-8 decoration-kp-red decoration-[3px] hover:underline hover:text-kp-red",
    btn: "bg-kp-red text-white italic hover:brightness-110",
    burger: "text-kp-red",
    drawer: "bg-kp-beige",
    drawerList: "text-kp-brown italic divide-y divide-kp-brown/15 [&>li]:w-full [&>li]:pt-4 !gap-4",
  },
};

const DesktopNav = memo(function DesktopNav({
  navItems,
  navButtons,
  theme,
}: {
  navItems: INavItem[];
  navButtons: INavItem[];
  theme: SiteTheme;
}) {
  const st = STYLES[theme];
  return (
    <nav
      className="hidden lg:flex items-center justify-end h-full w-full gap-4 xl:gap-8"
      aria-label="Main navigation"
    >
      <ul
        className={`flex items-center justify-center gap-4 font-bold text-sm xl:gap-8 xl:text-base ${st.nav}`}
      >
        {navItems?.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              title={`Maps to ${item.label}`}
              className={`whitespace-nowrap transition ${st.link}`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-center gap-2">
        {navButtons.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            title={`Maps to ${item.label}`}
            className={`font-black text-base flex items-center justify-center gap-2 py-3 px-8 transition ${st.btn}`}
          >
            <span className="whitespace-nowrap">{item.label}</span>
            {theme === "factory" ? (
              <CircleArrowRight size={20} className="text-factory-yellow" aria-hidden />
            ) : theme === "kaitai" || theme === "kaitaiPop" || theme === "kaitaiC" ? (
              <CircleArrowRight size={20} aria-hidden />
            ) : (
              <Image
                src="https://mac-hadis.s3.ap-northeast-1.amazonaws.com/icons/arrow-right-red.svg"
                alt="arrow right hadis"
                width={20}
                height={20}
                sizes="20px"
                loading="lazy"
              />
            )}
          </Link>
        ))}
      </div>
    </nav>
  );
});

const Header: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState(false);
  const pathname = usePathname();
  const navItems = resolveNavItems(pathname);
  const navButtons = resolveNavButtons(pathname);
  const theme = getSiteTheme(pathname);
  const st = STYLES[theme];

  const toggleMenu = useCallback(() => {
    setActiveMenu((prev) => !prev);
  }, []);

  return (
    <header
      className={`w-full h-16 lg:h-20 sticky top-0 z-50 ${st.header}`}
      aria-label="Website Header"
    >
      <div className="px-4 lg:px-7 flex overflow-y-auto items-center justify-between lg:justify-start gap-8 h-full relative">
        {/* Logo - Critical for LCP, keep priority */}
        <Link
          href="/"
          className="w-[70px] h-[45px] lg:w-[101px] lg:h-[64px] relative block"
        >
          <Image
            src="https://mac-hadis.s3.ap-northeast-1.amazonaws.com/hadis-logo.png"
            alt="Hadis Company Logo"
            fill
            priority
            sizes="(max-width: 1024px) 70px, 101px"
            className="object-contain"
          />
        </Link>

        <DesktopNav navItems={navItems} navButtons={navButtons} theme={theme} />

        <button
          className={`burger lg:hidden cursor-pointer flex items-center justify-center p-2 ${st.burger}`}
          onClick={toggleMenu}
          aria-label={activeMenu ? "Close menu" : "Open menu"}
          aria-expanded={activeMenu}
          type="button"
        >
          {activeMenu ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div
          className={`${st.drawer} w-full space-y-10 h-[100vh] fixed overflow-y-auto top-16 left-0 z-50 py-7 px-5 lg:hidden transition-transform duration-300 ${
            activeMenu ? "translate-x-0" : "translate-x-[-100%]"
          }`}
          aria-hidden={!activeMenu}
        >
          <ul className={`flex items-start flex-col justify-center gap-10 font-bold text-sm ${st.drawerList}`}>
            {navItems?.map((item) => (
              <li key={item.id} onClick={toggleMenu}>
                <Link
                  href={item.href}
                  title={`Maps to ${item.label}`}
                  className="whitespace-nowrap"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {theme === "factory" ? (
            <FactoryCtaButtons tone="light" className="w-full" onClick={toggleMenu} />
          ) : theme === "kaitai" ? (
            <div onClick={toggleMenu}>
              <KkCtaButtons />
            </div>
          ) : theme === "kaitaiC" ? (
            <div onClick={toggleMenu}>
              <KcCtaButtons position="header" />
            </div>
          ) : theme === "kaitaiPop" ? (
            <div onClick={toggleMenu}>
              <TripleButtons />
            </div>
          ) : (
            <div className="flex flex-col items-start justify-center w-full gap-4">
              <ContactBtn
                mobileLabel={ContactDetails.phoneNumber.label}
                label={ContactDetails.phoneNumber.label}
                href={ContactDetails.phoneNumber.href}
                variant="red"
                className="w-full sm:w-full text-3xl"
                onClick={toggleMenu}
              />
              <ContactBtn
                mobileLabel={ContactDetails.support.label}
                label={ContactDetails.support.label}
                href={ContactDetails.support.href}
                variant="blue"
                className="w-full sm:w-full text-xl"
                onClick={toggleMenu}
              />
              <ContactBtn
                mobileLabel={ContactDetails.line.label}
                label={ContactDetails.line.label}
                href={ContactDetails.line.href}
                variant="green"
                className="w-full sm:w-full text-xl"
                onClick={toggleMenu}
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
