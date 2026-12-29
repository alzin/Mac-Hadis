import { ChevronRight, Mail, MessageCircle, Phone } from "lucide-react";

import ContactDetails from "@/content/home/ContactDetails.json";
import { trackCta, type CtaPosition } from "../tracking";

/**
 * Phone / LINE / mail buttons in this page's style (square corners, orange phone button).
 * Same numbers and links as the rest of the site, from ContactDetails.json.
 *
 * - "lg": hero and contact section (phone takes its own row on phones)
 * - "sm": sticky bottom bar (one compact row)
 *
 * `position` goes out with the click events. `mail={false}` leaves only phone and LINE (mid-page rows).
 */
export const KkCtaButtons = ({
  position,
  size = "lg",
  mail = true,
  id,
  className = "",
}: {
  position: CtaPosition;
  size?: "lg" | "sm";
  mail?: boolean;
  id?: string;
  className?: string;
}) => {
  const lg = size === "lg";
  const side = lg
    ? "gap-1.5 px-2 py-3.5 text-sm min-[360px]:gap-2 min-[360px]:px-4 min-[360px]:text-base sm:px-6 sm:text-lg"
    : "flex-col gap-0.5 px-2 py-1.5 text-[11px] sm:w-44 sm:flex-row sm:gap-2 sm:px-5 sm:py-2.5 sm:text-base";

  return (
    <div
      id={id}
      className={
        lg
          ? `grid grid-cols-2 gap-3 sm:flex sm:flex-wrap ${className}`
          : `grid grid-cols-[1fr_3.5rem_3.5rem] gap-2 min-[360px]:grid-cols-[1fr_4rem_4rem] sm:flex sm:justify-center sm:gap-3 ${className}`
      }
    >
      <a
        href={ContactDetails.phoneNumber.href}
        onClick={() => trackCta("tel_click", position)}
        aria-label={`電話で相談する ${ContactDetails.phoneNumber.label}`}
        className={`group relative inline-flex items-center justify-center overflow-hidden bg-kp-red text-white transition hover:brightness-110 motion-safe:animate-cta-ring ${
          lg ? "col-span-2 gap-3 px-6 py-3.5" : "gap-2 px-3 py-2.5 sm:px-6"
        }`}
      >
        {/* Light sweep across the main button every few seconds (motion-safe only) */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 bg-gradient-to-r from-transparent via-white/45 to-transparent motion-safe:block motion-safe:animate-cta-shine"
        />
        <Phone className={lg ? "h-7 w-7 shrink-0" : "h-5 w-5 shrink-0"} aria-hidden />
        <span className="flex flex-col items-start leading-tight">
          <span className={lg ? "text-xs font-bold italic" : "hidden text-[11px] font-bold italic sm:block"}>
            通話無料・現場からもどうぞ
          </span>
          <span
            className={`whitespace-nowrap font-sans font-extrabold tracking-wide ${
              lg ? "text-2xl" : "text-base min-[360px]:text-lg sm:text-xl"
            }`}
          >
            {ContactDetails.phoneNumber.label}
          </span>
        </span>
        {lg && <ChevronRight className="h-5 w-5 shrink-0 transition group-hover:translate-x-0.5" aria-hidden />}
      </a>

      <a
        href={ContactDetails.line.href}
        onClick={() => trackCta("line_click", position)}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center whitespace-nowrap bg-kp-green font-bold italic text-white transition hover:brightness-110 ${side} ${mail ? "" : "col-span-2"}`}
      >
        <MessageCircle className={lg ? "h-5 w-5 shrink-0 min-[360px]:h-6 min-[360px]:w-6" : "h-5 w-5 shrink-0"} aria-hidden />
        {lg ? "LINEで即日査定" : (
          <span className="text-center leading-tight">
            LINE<span className="hidden sm:inline">で</span>
            <br className="sm:hidden" />
            即日査定
          </span>
        )}
      </a>

      {mail && <a
        href={ContactDetails.support.href}
        className={`inline-flex items-center justify-center whitespace-nowrap border-2 border-kp-brown font-bold italic text-kp-brown transition hover:bg-kp-brown hover:text-white ${side}`}
      >
        <Mail className={lg ? "h-5 w-5 shrink-0 min-[360px]:h-6 min-[360px]:w-6" : "h-5 w-5 shrink-0"} aria-hidden />
        {lg ? "メールで相談" : (
          <span>
            メール<span className="hidden sm:inline">で相談</span>
          </span>
        )}
      </a>}
    </div>
  );
};
