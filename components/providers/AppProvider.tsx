"use client";

import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { gsap, ScrollTrigger, easeInOutExpo, prefersReducedMotion } from "@/lib/gsap";

interface AppState {
  loaded: boolean;
  setLoaded: (v: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  contactOpen: boolean;
  contactPreset: string;
  openContact: (preset?: string) => void;
  closeContact: () => void;
  scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number; immediate?: boolean }) => void;
  lenis: React.MutableRefObject<Lenis | null>;
}

const AppCtx = createContext<AppState | null>(null);

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const lenis = useRef<Lenis | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactPreset, setContactPreset] = useState("");

  // Smooth scroll (Lenis) driven by GSAP's ticker so ScrollTrigger stays in sync
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const l = new Lenis({ lerp: reduce ? 1 : 0.085, smoothWheel: !reduce, wheelMultiplier: 0.95 });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  // Freeze scrolling while preloader, menu or modal is open
  const locked = !loaded || menuOpen || contactOpen;
  useEffect(() => {
    const l = lenis.current;
    if (locked) l?.stop();
    else l?.start();
    document.documentElement.classList.toggle("is-loading", !loaded);
  }, [locked, loaded]);

  // After the preloader, recalc all trigger positions (fonts/images settled)
  useEffect(() => {
    if (loaded) {
      const id = setTimeout(() => ScrollTrigger.refresh(), 120);
      return () => clearTimeout(id);
    }
  }, [loaded]);

  const scrollTo = useCallback<AppState["scrollTo"]>((target, opts = {}) => {
    const l = lenis.current;
    if (l) {
      l.start();
      l.scrollTo(target as never, { offset: opts.offset ?? 0, duration: 1.8, easing: easeInOutExpo, immediate: opts.immediate, force: true });
    } else if (typeof target === "string") {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const openContact = useCallback((preset = "") => {
    setContactPreset(preset);
    setContactOpen(true);
  }, []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  const value = useMemo(
    () => ({ loaded, setLoaded, menuOpen, setMenuOpen, contactOpen, contactPreset, openContact, closeContact, scrollTo, lenis }),
    [loaded, menuOpen, contactOpen, contactPreset, openContact, closeContact, scrollTo]
  );

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}
