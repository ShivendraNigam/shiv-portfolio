"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/lib/site";
import { Logo } from "../ui/Logo";

/** Two chevron panels — me and you — slide in from the sides and meet in the middle. */
function Panel({ side, children }: { side: "left" | "right"; children: React.ReactNode }) {
  const id = `glow-${side}`;
  return (
    <div className={`panel-${side} absolute top-0 h-full w-[58vw] ${side === "left" ? "left-0" : "right-0"}`}>
      <svg
        viewBox="0 0 800 1000"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible"
        style={{ transform: side === "right" ? "scaleX(-1)" : undefined }}
        aria-hidden
      >
        <defs>
          <linearGradient id={`${id}-fill`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" style={{ stopColor: "rgb(var(--bg))" }} />
            <stop offset="1" style={{ stopColor: "rgb(var(--bg-2))" }} />
          </linearGradient>
          <linearGradient id={`${id}-edge`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" style={{ stopColor: "rgb(var(--lime))", stopOpacity: 0 }} />
            <stop offset=".35" style={{ stopColor: "rgb(var(--lime))", stopOpacity: 0.9 }} />
            <stop offset=".5" stopColor="#ffffff" stopOpacity="1" />
            <stop offset=".65" style={{ stopColor: "rgb(var(--lime))", stopOpacity: 0.9 }} />
            <stop offset="1" style={{ stopColor: "rgb(var(--lime))", stopOpacity: 0 }} />
          </linearGradient>
          <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>
        <path d="M0 0 H470 C560 0 600 120 660 260 L760 500 L660 740 C600 880 560 1000 470 1000 H0 Z" fill={`url(#${id}-fill)`} />
        <path d="M470 0 C560 0 600 120 660 260 L760 500 L660 740 C600 880 560 1000 470 1000" fill="none" stroke={`url(#${id}-edge)`} strokeWidth="26" filter={`url(#${id}-blur)`} opacity=".7" />
        <path d="M470 0 C560 0 600 120 660 260 L760 500 L660 740 C600 880 560 1000 470 1000" fill="none" stroke={`url(#${id}-edge)`} strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={`absolute top-1/2 -translate-y-1/2 ${side === "left" ? "left-[17vw] md:left-[18vw]" : "right-[17vw] text-right md:right-[20vw]"}`}>{children}</div>
    </div>
  );
}

export function Together() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      tl.fromTo(".panel-left", { xPercent: -105 }, { xPercent: -16, ease: "power2.out", duration: 1 }, 0)
        .fromTo(".panel-right", { xPercent: 105 }, { xPercent: 16, ease: "power2.out", duration: 1 }, 0)
        .fromTo(".tg-x", { scale: 0, rotate: -180, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, ease: "back.out(2)", duration: 0.35 }, 0.7)
        .fromTo(".tg-label", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0.8)
        .fromTo(".tg-content", { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.1 }, 0.35)
        .to(".panel-left", { xPercent: -12, duration: 0.5, ease: "power1.inOut" }, 1.1)
        .to(".panel-right", { xPercent: 12, duration: 0.5, ease: "power1.inOut" }, 1.1);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[260vh]" aria-label="Working together">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />

        <Panel side="left">
          <div className="tg-content flex items-center gap-3 md:gap-5">
            <Logo size={64} className="h-7 w-7 shrink-0 text-fg sm:h-12 sm:w-12 md:h-20 md:w-20" />
            <div>
              <p className="text-sm font-semibold leading-none tracking-tight sm:text-2xl md:text-5xl">
                <span className="sm:hidden">{site.firstName}</span>
                <span className="hidden sm:inline">{site.name}</span>
              </p>
              <p className="mt-2 hidden text-xs text-muted sm:block md:text-sm">{site.handle}</p>
            </div>
          </div>
        </Panel>

        <Panel side="right">
          <p className="tg-content text-3xl font-semibold tracking-tight sm:text-5xl md:text-7xl">You</p>
        </Panel>

        <div className="tg-x absolute left-1/2 top-1/2 -ml-8 -mt-8 grid h-16 w-16 place-items-center rounded-full border border-accent/40 bg-bg/80 text-accent backdrop-blur">
          <span className="absolute inset-[-10px] rounded-full border border-dashed border-accent/25 spin-slow" />
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </div>

        <p className="tg-label label absolute inset-x-0 top-24 text-center text-accent md:top-28">● Together we build ●</p>
      </div>
    </section>
  );
}
