import { QRCodeSVG } from "qrcode.react";

import ContactDetails from "@/content/home/ContactDetails.json";
import { noBreak } from "../constants";
import { trackCta, type CtaPosition } from "../tracking";

/**
 * PC only: QR code for adding ハディズ on LINE from a phone. Drawn from the same link as the LINE
 * buttons (ContactDetails.json), so the two can't point at different accounts.
 */
export const LineQr = ({ position, className = "" }: { position: CtaPosition; className?: string }) => (
  <a
    href={ContactDetails.line.href}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => trackCta("line_click", position)}
    className={`hidden w-fit items-center gap-4 border-2 border-kp-green bg-white p-3 pr-5 text-left text-kp-brown transition hover:brightness-95 lg:flex ${className}`}
  >
    <QRCodeSVG value={ContactDetails.line.href} size={104} marginSize={2} title="LINE友だち追加のQRコード" className="shrink-0" />
    <span className={`text-sm font-bold leading-relaxed ${noBreak}`}>
      <span className="block text-base font-black text-kp-green">LINE 友だち追加</span>
      スマホで読み取って、
      <br />
      機械の写真を送ってください。
    </span>
  </a>
);
