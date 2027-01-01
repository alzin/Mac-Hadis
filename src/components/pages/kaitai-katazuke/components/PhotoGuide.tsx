import Image from "next/image";
import { MessageCircle } from "lucide-react";

/**
 * "Which 3 photos to send": one picture per photo, so the reader sees exactly what to shoot.
 * Tiles are real photos from Hadis's purchase reports, cropped to the part that matters.
 */
const SHOTS = [
  {
    n: "1",
    label: "機械の全体",
    hint: "正面から1枚",
    src: "/images/kaitai-katazuke-c/photo-guide/1-whole-machine.webp",
    alt: "撮影例：旋盤の全体を正面から写した写真",
  },
  {
    n: "2",
    label: "銘板（型番）",
    hint: "型番のプレート",
    src: "/images/kaitai-katazuke-c/photo-guide/2-nameplate.webp",
    alt: "撮影例：メーカーと型番が書かれた銘板に寄った写真",
  },
  {
    n: "3",
    label: "置き場所",
    hint: "出口までの道も",
    src: "/images/kaitai-katazuke-c/photo-guide/3-location.webp",
    alt: "撮影例：機械が置かれた作業場と、出口までの通路が写った写真",
  },
];

export const PhotoGuide = ({ tone = "dark" }: { tone?: "dark" | "light" }) => {
  const dark = tone === "dark";
  return (
    <figure className={`overflow-hidden ${dark ? "border-2 border-kp-green" : "rounded-lg border-4 border-kp-green bg-white"}`}>
      <figcaption className="flex items-center justify-center gap-2 bg-kp-green px-3 py-2 text-center text-sm font-black text-white md:text-base">
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
        LINEで送るのは、この3枚だけ
      </figcaption>
      <ol className={`grid grid-cols-3 gap-px ${dark ? "bg-kp-brown/15" : "bg-kp-green/30"}`}>
        {SHOTS.map((s) => (
          <li key={s.label} className={dark ? "bg-kp-beige" : "bg-white"}>
            <div className="relative aspect-square overflow-hidden">
              <Image src={s.src} alt={s.alt} fill sizes="(max-width: 640px) 33vw, 200px" className="object-cover" />
              <span className="absolute left-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-kp-green text-sm font-black text-white shadow">
                {s.n}
              </span>
            </div>
            <p className={`px-1 pt-2 text-center text-xs font-black md:text-sm ${dark ? "text-kp-brown" : "text-kp-brown"}`}>{s.label}</p>
            <p className={`px-1 pb-2 text-center text-[10px] md:text-xs ${dark ? "text-kp-brown/70" : "text-kp-brown/70"}`}>{s.hint}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
};
