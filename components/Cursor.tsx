"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Dot + trailing ring. Any element with data-cursor="Label" grows the ring
 * and shows the label; links/buttons get a softer hover state.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [mode, setMode] = useState<"idle" | "hover" | "label" | "down">("idle");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    document.documentElement.classList.add("has-cursor");

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const t = e.target as HTMLElement | null;
      const labelled = t?.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setLabel(labelled.dataset.cursor || "");
        setMode(labelled.dataset.cursor ? "label" : "hover");
      } else if (t?.closest("a, button, input, textarea, select, [role=button]")) {
        setLabel("");
        setMode("hover");
      } else {
        setLabel("");
        setMode("idle");
      }
    };
    const down = () => setMode((m) => (m === "idle" ? "down" : m));
    const up = () => setMode((m) => (m === "down" ? "idle" : m));
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.2 });

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = mode === "label" ? 88 : mode === "hover" ? 54 : mode === "down" ? 22 : 34;

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full"
        style={{
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
          transition: "width .45s cubic-bezier(.19,1,.22,1), height .45s cubic-bezier(.19,1,.22,1), margin .45s cubic-bezier(.19,1,.22,1), background-color .3s, border-color .3s",
          border: mode === "label" ? "1px solid transparent" : "1px solid rgb(var(--fg) / 0.45)",
          backgroundColor: mode === "label" ? "rgb(var(--lime))" : mode === "hover" ? "rgb(var(--fg) / 0.08)" : "transparent",
        }}
      >
        <span
          className="label whitespace-nowrap text-[0.6rem] font-semibold text-ink transition-opacity duration-300"
          style={{ opacity: mode === "label" ? 1 : 0, letterSpacing: "0.12em" }}
        >
          {label}
        </span>
      </div>
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[101] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-fg transition-opacity"
        style={{ opacity: mode === "label" ? 0 : 1 }}
      />
    </>
  );
}
