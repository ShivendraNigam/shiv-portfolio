"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/lib/site";
import { useApp } from "./providers/AppProvider";

/**
 * Multilingual greeting + big percentage counter, then a curtain lift.
 * Holds around 90% until the page (fonts/images) has actually loaded.
 */
export function Preloader() {
  const { setLoaded } = useApp();
  const [count, setCount] = useState(0);
  const [word, setWord] = useState(0);
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const greetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const words = site.preloaderGreetings;
    let w = 0;
    const iv = window.setInterval(() => {
      w = Math.min(w + 1, words.length - 2);
      setWord(w);
    }, 230);

    const state = { v: 0 };
    const pageReady = new Promise<void>((res) => {
      const ready = () => (document.fonts ? document.fonts.ready.then(() => res()) : res());
      if (document.readyState === "complete") ready();
      else window.addEventListener("load", ready, { once: true });
    });

    const tl = gsap.timeline();
    tl.to(state, { v: 90, duration: 2.1, ease: "power2.out", onUpdate: () => setCount(Math.round(state.v)) });

    let cancelled = false;
    tl.eventCallback("onComplete", async () => {
      await pageReady;
      if (cancelled) return;
      window.clearInterval(iv);
      setWord(words.length - 1);
      gsap
        .timeline()
        .to(state, { v: 100, duration: 0.7, ease: "power3.inOut", onUpdate: () => setCount(Math.round(state.v)) })
        .to([counterRef.current, greetRef.current], { yPercent: -120, opacity: 0, duration: 0.7, ease: "power4.in", stagger: 0.05 }, "+=0.25")
        .add(() => setLoaded(true), "-=0.1")
        .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" }, "-=0.2")
        .add(() => setDone(true));
    });

    return () => {
      cancelled = true;
      window.clearInterval(iv);
      tl.kill();
    };
  }, [setLoaded]);

  if (done) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[200] flex flex-col overflow-hidden bg-bg"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-live="polite"
      aria-label={`Loading ${count}%`}
    >
      {/* soft glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.13] blur-3xl"
        style={{ background: "radial-gradient(circle, rgb(var(--lime)) 0%, transparent 60%)" }}
      />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />

      <div className="relative flex flex-1 items-center justify-center">
        <div ref={greetRef} className="flex items-center gap-3 text-3xl font-medium text-fg md:text-5xl">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span key={word} className="inline-block animate-[greet_.35s_cubic-bezier(.19,1,.22,1)]">
            {site.preloaderGreetings[word]}
          </span>
        </div>
      </div>

      <div className="relative flex items-end justify-between px-6 pb-6 md:px-10 md:pb-8">
        <span className="label flex items-center gap-2 text-muted">
          <span className="blink h-1.5 w-1.5 rounded-full bg-accent" /> Loading experience
        </span>
        <div ref={counterRef} className="flex items-start leading-none">
          <span className="font-display text-[26vw] leading-[0.8] tracking-tight text-fg tabular-nums md:text-[13vw]">
            {String(count).padStart(2, "0")}
          </span>
          <span className="mt-2 font-mono text-xl text-accent md:text-3xl">%</span>
        </div>
      </div>

      <style>{`@keyframes greet{from{opacity:0;transform:translateY(40%)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
