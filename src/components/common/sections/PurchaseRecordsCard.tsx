import Image from "next/image";
import { ClampedText } from "../components/ClampedText";

interface IPurchaseRecordsCardProps {
  image: string;
  title: string;
}

/**
 * Listing titles look like "Maker★Machine type★Model★…". The machine type (the first part after the
 * maker with no digits and some Japanese, so specs like "3.7kW" and second brand names are skipped) becomes the card's bold name and the whole
 * title its subtitle. Titles without ★ show the whole title as the name.
 */
export const splitRecordTitle = (title: string) => {
  const clean = title.replace(/[★☆]+/g, "★").trim();
  const parts = clean.split("★").map((p) => p.trim()).filter(Boolean);
  const subtitle = clean.replace(/★/g, " ").replace(/\s+/g, " ").trim();
  if (parts.length < 2) return { name: subtitle, subtitle: "" };
  const rest = parts.slice(1).filter((p) => !/[0-9０-９]/.test(p));
  const japanese = /[\u3040-\u30ff\u4e00-\u9fff]/;
  const name =
    rest.find((p) => japanese.test(p)) ??
    parts.slice(1).find((p) => japanese.test(p)) ??
    (japanese.test(parts[0]) && !/[0-9０-９]/.test(parts[0]) ? parts[0] : undefined) ??
    rest[0] ??
    parts[1];
  return { name, subtitle };
};

/** 買取実績 card: red tag on the photo, bold machine name, listing title below (same idea as /kaitai-katazuke-c). */
export const PurchaseRecordsCard = ({ image, title }: IPurchaseRecordsCardProps) => {
  const { name, subtitle } = splitRecordTitle(title);
  return (
    <div className="group flex w-[47%] flex-col overflow-hidden border-b-4 border-[#B81122] bg-white shadow-custom-light md:w-[30%] lg:w-[22%]">
      <div className="relative aspect-[4/3] overflow-hidden bg-white">
        <Image
          src={image}
          alt={`買取実績：${subtitle || name}`}
          fill
          sizes="(max-width: 768px) 47vw, (max-width: 1024px) 30vw, 22vw"
          className="object-contain transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-0 top-0 bg-[#B81122] px-2 py-0.5 text-[11px] font-bold italic text-white lg:text-xs">
          買取実績
        </span>
      </div>
      <div className="flex-1 bg-[#FBF1F2] px-3 pb-3 pt-2.5">
        <p className="text-[15px] font-black italic leading-tight text-[#111111] lg:text-xl">{name}</p>
        {subtitle && (
          <div className="mt-1">
            <ClampedText text={subtitle} className="line-clamp-2 text-[11px] leading-snug text-[#4F4537] lg:text-xs" />
          </div>
        )}
      </div>
    </div>
  );
};
