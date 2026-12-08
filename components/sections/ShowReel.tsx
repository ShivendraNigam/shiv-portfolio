"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/db/types";
import { ScrollTrigger } from "@/lib/gsap";
import { ProjectVisual } from "../ProjectVisual";
import { useApp } from "../providers/AppProvider";

const Icon = {
  role: (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="8" cy="5" r="2.5" />
      <path d="M3 14c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
    </svg>
  ),
  stack: (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 2 14 5 8 8 2 5Z M2 8l6 3 6-3 M2 11l6 3 6-3" />
    </svg>
  ),
  year: (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="3" width="12" height="11" rx="2" />
      <path d="M2 7h12M5 1.5v3M11 1.5v3" />
    </svg>
  ),
};

/**
 * Pinned, scroll-driven reel: each scroll "page" wipes in the next project.
 * Arrows/dots jump by scrolling to that slide's position.
 */
export function ShowReel({ projects }: { projects: Project[] }) {
  const { scrollTo } = useApp();
  const wrap = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const bar = useRef<HTMLSpanElement>(null);
  const n = projects.length;

  useEffect(() => {
    if (!wrap.current) return;
    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
        setActive(Math.min(n - 1, Math.floor(self.progress * n * 0.999)));
      },
    });
    return () => st.kill();
  }, [n]);

  const goTo = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const idx = (i + n) % n;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    scrollTo(top + span * ((idx + 0.5) / n));
  };

  const pad = (v: number) => String(v).padStart(2, "0");

  return (
    <section ref={wrap} id="work" className="relative" style={{ height: `${n * 110}vh` }} aria-label="Selected work">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[#0b0c09] text-white">
        {projects.map((p, i) => {
          const state = i < active ? "past" : i === active ? "active" : "next";
          return (
            <article
              key={p.id}
              className="absolute inset-0"
              style={{
                zIndex: i + 1,
                clipPath: state === "next" ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 0% 0%)",
                transition: "clip-path 1.25s cubic-bezier(.76,0,.24,1)",
              }}
              aria-hidden={state !== "active"}
            >
              <div
                className="absolute inset-0"
                style={{
                  transform: state === "next" ? "scale(1.18) translateY(8%)" : state === "past" ? "scale(1) translateY(-4%)" : "none",
                  filter: state === "past" ? "brightness(.4)" : "none",
                  transition: "transform 1.6s cubic-bezier(.19,1,.22,1), filter 1.2s ease",
                }}
              >
                <ProjectVisual project={p} variant="reel" priority={i === 0} />
              </div>

              {/* readability gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />

              {/* giant index */}
              <span
                className="pointer-events-none absolute -bottom-[3vw] right-[2vw] font-display leading-none text-white/[0.07]"
                style={{ fontSize: "min(34vw, 62vh)" }}
              >
                {pad(i + 1)}
              </span>

              {/* text */}
              <div className="absolute inset-x-0 bottom-0 px-5 pb-24 md:px-10 md:pb-24">
                <div className="overflow-hidden">
                  <p
                    className="label mb-3 text-lime"
                    style={{ transform: state === "active" ? "none" : "translateY(120%)", transition: "transform 1s cubic-bezier(.19,1,.22,1) .35s" }}
                  >
                    {p.tagline}
                  </p>
                </div>
                <a
                  href={p.live_url ?? undefined}
                  target={p.live_url ? "_blank" : undefined}
                  rel="noreferrer"
                  data-cursor={p.live_url ? "Visit" : undefined}
                  className="block overflow-hidden"
                  tabIndex={state === "active" ? 0 : -1}
                >
                  <h3
                    className="max-w-[14ch] text-[11vw] font-bold uppercase leading-[0.92] tracking-tight md:text-[6.4vw]"
                    style={{
                      transform: state === "active" ? "none" : "translateY(105%)",
                      transition: "transform 1.15s cubic-bezier(.19,1,.22,1) .25s",
                    }}
                  >
                    {p.title}
                  </h3>
                </a>
                <ul
                  className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/70 md:text-sm"
                  style={{ opacity: state === "active" ? 1 : 0, transition: "opacity .8s ease .55s" }}
                >
                  <li className="flex items-center gap-2">{Icon.role} {p.role}</li>
                  <li className="flex items-center gap-2">{Icon.stack} {p.stack.join(" · ")}</li>
                  <li className="flex items-center gap-2">{Icon.year} {p.year}</li>
                  {p.live_url && (
                    <li>
                      <a href={p.live_url} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-3 py-1 text-white transition-colors hover:border-lime hover:bg-lime hover:text-ink">
                        Visit live ↗
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </article>
          );
        })}

        {/* header */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[60] flex items-start justify-between px-5 pt-24 md:px-10 md:pt-6">
          <div>
            <p className="label text-white/50">Selected work</p>
            <p className="mt-1 text-lg font-bold uppercase tracking-tight md:text-2xl">Show reel</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="label text-white/70 tabular-nums">
              {pad(active + 1)} / {pad(n)}
            </span>
            <span className="relative block h-px w-24 bg-white/20 md:w-36">
              <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-lime" />
            </span>
          </div>
        </div>

        {/* controls */}
        <div className="absolute inset-x-0 bottom-7 z-[60] flex items-center justify-center gap-4">
          <button onClick={() => goTo(active - 1)} aria-label="Previous project" className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition-colors hover:border-lime hover:text-lime">
            ‹
          </button>
          <div className="flex items-center gap-2">
            {projects.map((p, i) => (
              <button
                key={p.id}
                onClick={() => goTo(i)}
                aria-label={`Go to ${p.title}`}
                className="h-1.5 rounded-full transition-all duration-500 ease-expo"
                style={{ width: i === active ? 28 : 6, background: i === active ? "rgb(var(--lime))" : "rgb(255 255 255 / .35)" }}
              />
            ))}
          </div>
          <button onClick={() => goTo(active + 1)} aria-label="Next project" className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition-colors hover:border-lime hover:text-lime">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
