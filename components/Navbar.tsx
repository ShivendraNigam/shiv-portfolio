"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { useApp } from "./providers/AppProvider";
import { Logo } from "./ui/Logo";
import { Scramble } from "./ui/Scramble";

function ThemeToggle() {
  const toggle = (e: React.MouseEvent) => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    const apply = () => {
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch {}
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const x = e.clientX;
    const y = e.clientY;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = doc.startViewTransition(apply);
    t.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 800, easing: "cubic-bezier(.76,0,.24,1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  };

  return (
    <button onClick={toggle} aria-label="Toggle colour theme" className="group grid h-10 w-10 place-items-center rounded-full">
      <svg viewBox="0 0 24 24" className="h-6 w-6 transition-transform duration-700 ease-expo group-hover:rotate-180">
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 2a10 10 0 0 1 0 20Z" fill="currentColor" />
      </svg>
    </button>
  );
}

function useLocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timezone }).format(new Date());
    setT(fmt());
    const id = setInterval(() => setT(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export function Navbar() {
  const { menuOpen, setMenuOpen, scrollTo, loaded, openContact } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const time = useLocalTime();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setMenuOpen]);

  const go = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => scrollTo(href), menuOpen ? 650 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={loaded ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1], delay: 0.5 }}
        className="fixed inset-x-0 top-3 z-[80] mx-auto w-[min(560px,calc(100vw-24px))] md:top-4"
      >
        <nav
          className={`glass flex h-14 items-center justify-between rounded-2xl px-2 text-fg transition-all duration-500 ${
            scrolled ? "shadow-[0_10px_40px_-10px_rgba(0,0,0,.5)]" : ""
          }`}
        >
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="relative grid h-10 w-10 place-items-center rounded-full"
          >
            <span className={`absolute h-[1.5px] w-5 bg-current transition-all duration-500 ease-expo ${menuOpen ? "rotate-45" : "-translate-y-[4px]"}`} />
            <span className={`absolute h-[1.5px] bg-current transition-all duration-500 ease-expo ${menuOpen ? "w-5 -rotate-45" : "w-3.5 translate-x-[-3px] translate-y-[4px]"}`} />
          </button>

          <button onClick={() => go("#home")} aria-label="Back to top" className="text-accent transition-transform duration-700 ease-expo hover:rotate-90">
            <Logo size={30} />
          </button>

          <ThemeToggle />
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="menu"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(100% 0% 0% 0%)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-bg-2 text-fg"
            data-lenis-prevent
          >
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
            <div
              className="pointer-events-none absolute -right-[20vw] -top-[20vw] h-[60vw] w-[60vw] rounded-full opacity-20 blur-3xl"
              style={{ background: "radial-gradient(circle, rgb(var(--lime)), transparent 60%)" }}
            />
            <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center gap-10 px-6 pt-24 md:flex-row md:items-center md:justify-between md:px-10">
              <ul className="flex flex-col">
                {navLinks.map((l, i) => (
                  <li key={l.href} className="overflow-hidden">
                    <motion.button
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-110%" }}
                      transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1], delay: 0.25 + i * 0.06 }}
                      onClick={() => go(l.href)}
                      className="group flex items-baseline gap-4 py-1 text-left"
                    >
                      <span className="label text-muted transition-colors group-hover:text-accent">0{i + 1}</span>
                      <span className="font-display text-[13vw] uppercase leading-[0.95] transition-all duration-500 ease-expo group-hover:translate-x-4 group-hover:text-accent md:text-[6.5vw]">
                        {l.label}
                      </span>
                    </motion.button>
                  </li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-col gap-8 md:max-w-xs"
              >
                <div>
                  <p className="label mb-3 text-muted">Get in touch</p>
                  <a href={`mailto:${site.email}`} className="text-lg underline decoration-accent/50 underline-offset-4 hover:text-accent">
                    {site.email}
                  </a>
                </div>
                <div>
                  <p className="label mb-3 text-muted">Social</p>
                  <ul className="flex flex-col gap-1">
                    {site.socials.map((s) => (
                      <li key={s.label}>
                        <a href={s.href} target="_blank" rel="noreferrer" className="text-lg hover:text-accent">
                          <Scramble text={s.label} trigger="hover" /> ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    setTimeout(() => openContact(), 500);
                  }}
                  className="w-fit rounded-full bg-lime px-6 py-3 font-medium text-ink transition-transform hover:scale-105"
                >
                  Start a project →
                </button>
              </motion.div>
            </div>
            <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-6 pb-6 md:px-10">
              <span className="label text-muted">
                {site.location} — {time} {site.tzLabel}
              </span>
              <span className="label flex items-center gap-2 text-muted">
                <span className="blink h-1.5 w-1.5 rounded-full bg-accent" /> Available for projects
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
