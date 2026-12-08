"use client";

import { useEffect, useRef } from "react";

/**
 * Adds `is-in` to its element once it scrolls into view.
 * Children using `.reveal-line` / `.fade-up` animate from CSS.
 */
export function Reveal({
  as: Tag = "div",
  className = "",
  children,
  threshold = 0.2,
  once = true,
  style,
  ...rest
}: {
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
  threshold?: number;
  once?: boolean;
  style?: React.CSSProperties;
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          if (once) io.disconnect();
        } else if (!once) el.classList.remove("is-in");
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once]);
  return (
    <Tag ref={ref} className={className} style={style} {...rest}>
      {children}
    </Tag>
  );
}

/** Splits lines (array) into masked spans for the line-reveal effect. */
export function Lines({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
}: {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
}) {
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span key={i} className={`reveal-line ${lineClassName}`} style={{ ["--i" as string]: i, ["--d" as string]: `${delay}ms` }}>
          <span>{l}</span>
        </span>
      ))}
    </span>
  );
}
