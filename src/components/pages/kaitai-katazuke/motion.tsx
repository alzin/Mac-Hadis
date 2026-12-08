"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const reducedMotion = () =>
  typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Calls back once when the element first scrolls into view. */
const useInView = <T extends Element>(margin = "0px 0px -12% 0px") => {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, seen] as const;
};

/**
 * Fades and lifts its content in on first scroll into view. Only opacity and transform change,
 * so nothing reflows. Reduced-motion users see the content at once. Use below the first view only.
 */
export const Reveal = ({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) => {
  const [ref, seen] = useInView<HTMLDivElement & HTMLLIElement>();
  const style: CSSProperties = delay ? { transitionDelay: `${delay}ms` } : {};
  return (
    <Tag
      ref={ref}
      style={style}
      className={`transition duration-700 ease-out motion-reduce:transition-none ${
        seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </Tag>
  );
};

/** Counts up to `value` once in view. The server renders the final number, so crawlers read the real figure. */
export const CountUp = ({ value, duration = 1200 }: { value: number; duration?: number }) => {
  const [ref, seen] = useInView<HTMLSpanElement>("0px");
  const [shown, setShown] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    if (!seen || started.current || reducedMotion() || value === 0) return;
    started.current = true;
    const t0 = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    setShown(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
};
