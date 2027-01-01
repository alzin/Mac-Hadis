"use client";

import { useEffect, useRef, useState } from "react";

interface IClampedTextProps {
  text: string;
  /** Classes for the clamped paragraph (font size, colour, line-clamp-N). */
  className?: string;
}

/**
 * Text clamped to a few lines that, only when it is actually cut off, shows the full text in a
 * tooltip: on hover with a mouse, on tap on touch screens, and with Enter/Space from the keyboard.
 * The full text stays in the DOM, so screen readers and crawlers always get all of it.
 */
export const ClampedText = ({ text, className = "" }: IClampedTextProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const pointerType = useRef<string>("");
  const [isClamped, setIsClamped] = useState(false);
  const [open, setOpen] = useState(false);

  // Track whether the text overflows its clamp; card widths change with the viewport.
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const check = () => setIsClamped(el.scrollHeight - el.clientHeight > 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [text]);

  // Close on a tap/click outside or on Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const interactive = isClamped
    ? {
        role: "button",
        tabIndex: 0,
        "aria-expanded": open,
        onPointerDown: (e: React.PointerEvent) => (pointerType.current = e.pointerType),
        onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setOpen(true),
        onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && setOpen(false),
        // A mouse click while hovering keeps it open; a tap toggles it.
        onClick: () => setOpen((o) => (pointerType.current === "mouse" ? true : !o)),
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((o) => !o);
          }
        },
        onBlur: () => setOpen(false),
      }
    : {};

  return (
    <div
      ref={wrapperRef}
      className={`relative flex items-end gap-1 ${isClamped ? "cursor-pointer rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[#B81122]/40" : ""}`}
      {...interactive}
    >
      <p ref={textRef} className={`min-w-0 flex-1 ${className}`}>
        {text}
      </p>

      {isClamped && (
        <>
          {/* Hint that the text has more: a small red "+" badge that turns into "×" while open. */}
          <span
            aria-hidden="true"
            className={`mb-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white transition duration-200 lg:h-[18px] lg:w-[18px] ${
              open ? "rotate-45 bg-[#111111]" : "bg-[#B81122]"
            }`}
          >
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2v8M2 6h8" strokeLinecap="round" />
            </svg>
          </span>

          <div
            aria-hidden="true"
            className={`absolute -left-1.5 -right-1.5 bottom-full z-20 mb-2.5 origin-bottom rounded-md border-t-[3px] border-[#B81122] bg-white px-3 py-2.5 shadow-[0_10px_30px_rgba(17,17,17,0.22)] ring-1 ring-black/5 transition duration-200 ease-out ${
              open ? "visible translate-y-0 scale-100 opacity-100" : "invisible translate-y-1 scale-95 opacity-0"
            }`}
          >
            <span className="mb-1 block text-[10px] font-bold tracking-wider text-[#B81122] lg:text-[11px]">商品詳細</span>
            <span className="block text-[12px] font-medium leading-relaxed text-[#111111] lg:text-[13px]">{text}</span>
            {/* Arrow pointing at the "+" badge. */}
            <span className="absolute -bottom-[6px] right-3 h-3 w-3 rotate-45 border-b border-r border-black/5 bg-white" />
          </div>
        </>
      )}
    </div>
  );
};
