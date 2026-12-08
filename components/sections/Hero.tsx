"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { site } from "@/lib/site";
import { useApp } from "../providers/AppProvider";
import { Logo } from "../ui/Logo";
import { Scramble } from "../ui/Scramble";

/* ── Code window that types itself out (default hero visual) ── */
type Tok = [string, string]; // [text, className]
const CODE: Tok[][] = [
  [["export default ", "text-[#c792ea]"], ["function ", "text-[#c792ea]"], ["YourProduct", "text-[#82aaff]"], ["() {", "text-white/70"]],
  [["  const ", "text-[#c792ea]"], ["idea ", "text-white"], ["= ", "text-white/60"], ["useIdea", "text-[#82aaff]"], ["(", "text-white/70"], ['"yours"', "text-lime"], [");", "text-white/70"]],
  [["  const ", "text-[#c792ea]"], ["ui ", "text-white"], ["= ", "text-white/60"], ["design", "text-[#82aaff]"], ["(idea, { motion: ", "text-white/70"], ["true", "text-[#f78c6c]"], [" });", "text-white/70"]],
  [["  const ", "text-[#c792ea]"], ["api ", "text-white"], ["= ", "text-white/60"], ["await ", "text-[#c792ea]"], ["build", "text-[#82aaff]"], ["(ui, ", "text-white/70"], ['"next.js"', "text-lime"], [");", "text-white/70"]],
  [["", ""]],
  [["  return ", "text-[#c792ea]"], ["<", "text-white/50"], ["Ship ", "text-[#ffcb6b]"], ["fast polished ", "text-[#c3e88d]"], ["/>", "text-white/50"], [";", "text-white/70"]],
  [["}", "text-white/70"]],
];
const TOTAL = CODE.reduce((n, l) => n + l.reduce((m, t) => m + t[0].length, 0) + 1, 0);

function CodeWindow({ start }: { start: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setN(Math.min(i, TOTAL));
      if (i >= TOTAL) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
  }, [start]);

  let left = n;
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f0a]/90 shadow-[0_50px_120px_-30px_rgba(0,0,0,.9)] backdrop-blur-xl">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white/60">your-product.tsx</span>
          <span className="font-mono text-[11px] text-white/25">api/route.ts</span>
        </div>
        <pre className="min-h-[170px] overflow-hidden px-4 py-4 font-mono text-[10.5px] leading-[1.75] sm:px-5 sm:text-[12px] md:min-h-[190px] md:text-[13.5px]">
          {CODE.map((line, li) => {
            const lineLen = line.reduce((m, t) => m + t[0].length, 0) + 1;
            const show = Math.max(0, Math.min(lineLen, left));
            left -= lineLen;
            let rem = show;
            const typingHere = show > 0 && show < lineLen;
            return (
              <div key={li} className="flex">
                <span className="mr-4 w-4 select-none text-right text-white/20">{li + 1}</span>
                <span className={typingHere || (n >= TOTAL && li === CODE.length - 1) ? "caret" : ""}>
                  {line.map(([t, c], ti) => {
                    const part = t.slice(0, Math.max(0, rem));
                    rem -= t.length;
                    return (
                      <span key={ti} className={c}>
                        {part}
                      </span>
                    );
                  })}
                </span>
              </div>
            );
          })}
        </pre>
      </div>

      {/* floating chips */}
      <div
        className="absolute -right-4 -top-5 flex items-center gap-2 rounded-full border border-white/10 bg-[#11140d] px-3.5 py-2 text-xs text-white shadow-xl transition-all duration-700 ease-expo md:-right-10"
        style={{ opacity: n >= TOTAL ? 1 : 0, transform: n >= TOTAL ? "none" : "translateY(10px)" }}
      >
        <span className="grid h-4 w-4 place-items-center rounded-full bg-lime text-[10px] font-bold text-ink">✓</span>
        Deployed to production
      </div>
      <div className="float-y absolute -bottom-5 -left-4 flex items-center gap-2 rounded-full border border-white/10 bg-[#11140d] px-3.5 py-2 text-xs text-white shadow-xl md:-left-12">
        <span className="relative flex h-2 w-2">
          <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-lime" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
        </span>
        Build passing
      </div>
    </div>
  );
}

export function Hero() {
  const { loaded, scrollTo } = useApp();
  const root = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const [typing, setTyping] = useState(false);

  // Intro: letters rise after the preloader lifts
  useEffect(() => {
    if (!loaded || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-char",
        { y: 0, yPercent: 110, rotate: 6 },
        { y: 0, yPercent: 0, rotate: 0, duration: 1.4, ease: "expo.out", stagger: 0.045, delay: 0.15 }
      );
      gsap.fromTo(visualRef.current, { y: 140, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 1.6, ease: "expo.out", delay: 0.55, onStart: () => setTyping(true) });
      gsap.fromTo(".hero-meta", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.08, delay: 0.9 });
    }, root);
    return () => ctx.revert();
  }, [loaded]);

  // Scroll parallax
  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true } as ScrollTrigger.Vars;
      gsap.to(nameRef.current, { yPercent: 28, scale: 0.94, ease: "none", scrollTrigger: st });
      gsap.to(visualRef.current, { yPercent: -18, ease: "none", scrollTrigger: st });
      gsap.to(metaRef.current, { opacity: 0, y: -40, ease: "none", scrollTrigger: { ...st, end: "40% top" } });
    }, root);
    return () => ctx.revert();
  }, []);

  // Mouse tilt on the visual
  useEffect(() => {
    const el = tiltRef.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const rx = gsap.quickTo(el, "rotationX", { duration: 1, ease: "power3" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 1, ease: "power3" });
    const move = (e: PointerEvent) => {
      rx(((e.clientY / innerHeight) - 0.5) * -10);
      ry(((e.clientX / innerWidth) - 0.5) * 14);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const lines = [site.firstName.toUpperCase(), site.lastName.toUpperCase()];

  return (
    <section ref={root} id="home" className="relative h-[100svh] min-h-[620px] overflow-hidden">
      {/* ambient glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[-20%] h-[90vh] w-[120vw] -translate-x-1/2 opacity-30"
        style={{ background: "radial-gradient(50% 50% at 50% 50%, rgb(var(--lime) / .35), transparent 70%)" }}
      />

      {/* Giant name */}
      <div ref={nameRef} className="absolute inset-x-0 top-[15vh] select-none will-change-transform md:top-[7vh]" aria-label={site.name}>
        {lines.map((word, li) => (
          <div key={li} className="flex justify-center overflow-hidden leading-[0.82]" aria-hidden>
            {word.split("").map((ch, i) => (
              <span
                key={i}
                className="hero-char inline-block translate-y-[110%] font-display uppercase"
                style={{
                  fontSize: li === 0 ? "min(21.8vw, 46vh)" : "min(21.8vw, 46vh)",
                  backgroundImage: "linear-gradient(180deg, rgb(var(--name-from)) 8%, rgb(var(--name-from) / .85) 40%, rgb(var(--name-to)) 96%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {ch}
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Foreground visual */}
      <div ref={visualRef} className="absolute inset-x-0 bottom-[23vh] flex justify-center px-5 opacity-0 md:bottom-[13vh]" style={{ perspective: 1400 }}>
        <div ref={tiltRef} className="w-[min(560px,100%)]" style={{ transformStyle: "preserve-3d" }}>
          {site.heroPortrait ? (
            <img src={site.heroPortrait} alt={site.name} className="mx-auto max-h-[70vh] w-auto [mask-image:linear-gradient(to_bottom,black_75%,transparent)]" />
          ) : (
            <CodeWindow start={typing} />
          )}
        </div>
      </div>

      {/* Bottom meta */}
      <div ref={metaRef} className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 px-5 pb-5 md:px-10 md:pb-7">
        <div className="hero-meta opacity-0">
          <p className="label mb-2 text-muted">Featured work</p>
          <p className="flex flex-wrap items-center gap-x-2 text-xs font-medium sm:text-sm md:text-base">
            {site.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-2">
                {i > 0 && <span className="text-accent">•</span>}
                {r}
              </span>
            ))}
          </p>
        </div>

        <button onClick={() => scrollTo("#work")} className="hero-meta hidden flex-col items-center gap-2 opacity-0 md:flex" aria-label="Scroll to work">
          <span className="label text-muted">Scroll</span>
          <span className="relative block h-10 w-px overflow-hidden bg-fg/10">
            <span className="scroll-cue absolute inset-0 bg-accent" />
          </span>
        </button>

        <div className="hero-meta hidden text-right opacity-0 sm:block">
          <p className="label mb-2 text-muted">Social</p>
          <p className="flex items-center justify-end gap-2 text-sm font-medium md:text-base">
            {site.socials.map((s, i) => (
              <span key={s.label} className="flex items-center gap-2">
                {i > 0 && <span className="text-accent">•</span>}
                <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-accent">
                  <Scramble text={s.label} trigger="hover" />
                </a>
              </span>
            ))}
          </p>
        </div>
      </div>

      <span className="sr-only">
        <Logo /> {site.name} — {site.roles.join(", ")}
      </span>
    </section>
  );
}
