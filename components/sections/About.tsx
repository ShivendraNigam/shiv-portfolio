"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/lib/site";
import { Lines, Reveal } from "../ui/Reveal";

const TERMINAL: Array<{ cmd: string; out: React.ReactNode }> = [
  { cmd: "whoami", out: <>{site.name.toLowerCase()} — {site.roles[0].toLowerCase()}</> },
  { cmd: "cat stack.txt", out: <span className="text-white/70">{site.about.stack.slice(0, 7).join("  ")}</span> },
  {
    cmd: "status --now",
    out: (
      <span className="flex items-center gap-2 text-lime">
        <span className="blink h-2 w-2 rounded-full bg-lime" /> available for new projects
      </span>
    ),
  },
  { cmd: "location", out: <>{site.location.toLowerCase()} · {site.tzLabel} (UTC+5:30) · remote-friendly</> },
];

function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let iv: ReturnType<typeof setInterval>;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        io.disconnect();
        let i = 0;
        iv = setInterval(() => {
          i++;
          setShown(i);
          if (i >= TERMINAL.length) clearInterval(iv);
        }, 520);
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(iv);
    };
  }, []);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f0a] shadow-[0_40px_100px_-30px_rgba(0,0,0,.8)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-auto font-mono text-[11px] text-white/40">~/shivendra — zsh</span>
      </div>
      <div className="min-h-[260px] space-y-4 p-5 font-mono text-[13px] leading-relaxed text-white md:p-6 md:text-sm">
        {TERMINAL.map((l, i) => (
          <div key={l.cmd} className="transition-all duration-500" style={{ opacity: i < shown ? 1 : 0, transform: i < shown ? "none" : "translateY(8px)" }}>
            <div>
              <span className="text-lime">~ $</span> {l.cmd}
            </div>
            <div className="mt-1 text-white/85">{l.out}</div>
          </div>
        ))}
        <div className={`${shown >= TERMINAL.length ? "caret" : ""} text-lime`}>~ $</div>
      </div>
    </div>
  );
}

export function About() {
  const root = useRef<HTMLElement>(null);
  const mono = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(mono.current, { yPercent: 18 }, { yPercent: -18, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(card.current, { y: 80 }, { y: -40, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  const [a, work, b] = site.about.lead;

  return (
    <section ref={root} id="about" className="relative overflow-hidden py-28 md:py-40">
      <div
        ref={mono}
        aria-hidden
        className="text-outline pointer-events-none absolute -right-[4vw] top-1/2 -translate-y-1/2 select-none font-display leading-none"
        style={{ fontSize: "48vw" }}
      >
        SN
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 md:grid-cols-[1.1fr_1fr] md:items-center md:px-10">
        <Reveal>
          <p className="label fade-up mb-6 flex items-center gap-2 text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {site.about.label}
          </p>
          <h2 className="text-[11vw] font-bold leading-[0.98] tracking-tight md:text-[4.6vw]">
            <Lines
              lines={[
                a,
                <>
                  <em className="font-serif font-normal italic text-accent">{work}</em> {b}
                </>,
              ]}
            />
          </h2>
          <p className="fade-up mt-8 max-w-lg text-base leading-relaxed text-muted md:text-lg" style={{ ["--d" as string]: "250ms" }}>
            {site.about.body}
          </p>
          <p className="label fade-up mt-10 text-muted" style={{ ["--d" as string]: "350ms" }}>
            {site.about.tags.join(" · ")}
          </p>
          <ul className="fade-up mt-6 flex max-w-lg flex-wrap gap-2" style={{ ["--d" as string]: "420ms" }}>
            {site.about.stack.map((s) => (
              <li key={s} className="rounded-full border hairline px-3 py-1 text-xs text-fg/80 transition-colors hover:border-accent hover:text-accent">
                {s}
              </li>
            ))}
          </ul>
          <p className="label fade-up mt-10 flex items-center gap-2 text-accent" style={{ ["--d" as string]: "500ms" }}>
            Happy to collaborate <span className="blink h-1.5 w-1.5 rounded-full bg-accent" />
          </p>
        </Reveal>

        <div ref={card} className="relative">
          {site.aboutImage ? (
            <div className="corners relative aspect-[4/5] overflow-hidden rounded-2xl p-2">
              <img src={site.aboutImage} alt={site.name} className="h-full w-full rounded-xl object-cover" />
            </div>
          ) : (
            <div className="corners p-3">
              <Terminal />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
