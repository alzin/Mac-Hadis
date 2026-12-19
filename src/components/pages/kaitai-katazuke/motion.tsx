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
 * so nothing reflows. The server renders the content visible, so it reads without JavaScript
 * (crawlers, AI assistants, failed bundles). After hydration, only elements still below the fold
 * are hidden and then revealed; anything already on screen, and reduced-motion users, are left alone.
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
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const [phase, setPhase] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setPhase("hidden");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPhase("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style: CSSProperties = delay && phase === "shown" ? { transitionDelay: `${delay}ms` } : {};
  return (
    <Tag
      ref={ref}
      style={style}
      className={`${phase === "static" ? "" : "transition duration-700 ease-out motion-reduce:transition-none"} ${
        phase === "hidden" ? "translate-y-6 opacity-0" : ""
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
