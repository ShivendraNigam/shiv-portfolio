"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { useApp } from "./providers/AppProvider";
import { Logo } from "./ui/Logo";
import { Magnetic } from "./ui/Magnetic";
import { Scramble } from "./ui/Scramble";

/**
 * Reveal footer: the wrapper clips a fixed footer, so the page appears to slide
 * up and uncover it.
 */
export function Footer() {
  const { openContact, scrollTo } = useApp();
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: site.timezone }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative h-[100svh] min-h-[640px]" style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}>
      <footer className="fixed bottom-0 flex h-[100svh] min-h-[640px] w-full flex-col justify-between overflow-hidden bg-bg px-5 pb-6 pt-28 md:px-10 md:pb-8">
        <div
          className="pointer-events-none absolute bottom-[-30vh] left-1/2 h-[80vh] w-[100vw] -translate-x-1/2 opacity-25"
          style={{ background: "radial-gradient(50% 50% at 50% 50%, rgb(var(--lime) / .45), transparent 70%)" }}
        />

        <div className="relative flex flex-1 flex-col justify-center gap-10 md:flex-row md:items-center md:justify-between">
          <h2 className="text-[16vw] font-bold leading-[0.9] tracking-tighter md:text-[9vw]">
            {site.footer.title[0]}
            <br />
            <span className="text-accent">{site.footer.title[1]}</span>
          </h2>
          <Magnetic strength={0.45}>
            <button
              onClick={() => openContact()}
              data-cursor="Hi!"
              className="grid h-36 w-36 place-items-center rounded-full bg-fg text-base font-semibold text-bg transition-colors duration-300 hover:bg-lime hover:text-ink md:h-44 md:w-44 md:text-lg"
            >
              Let’s Talk
            </button>
          </Magnetic>
        </div>

        <div className="relative grid gap-10 border-t hairline pt-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo size={30} className="text-accent" />
              <span className="font-semibold">{site.name}</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted">{site.footer.blurb}</p>
          </div>
          <div>
            <p className="label mb-3 text-muted">Sitemap</p>
            <ul className="space-y-1.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <button onClick={() => scrollTo(l.href)} className="hover:text-accent">
                    <Scramble text={l.label} trigger="hover" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label mb-3 text-muted">Socials</p>
            <ul className="space-y-1.5 text-sm">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-accent">
                    <Scramble text={s.label} trigger="hover" /> ↗
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-accent">
                  Email ↗
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="label mb-3 text-muted">Local time</p>
            <p className="font-mono text-sm tabular-nums">
              {time} <span className="text-muted">{site.tzLabel}</span>
            </p>
            <p className="mt-1 text-sm text-muted">{site.location}</p>
          </div>
        </div>

        <div className="relative mt-8 flex items-center justify-between text-xs text-muted">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <button onClick={() => scrollTo(0)} className="label hover:text-accent">
            Back to top ↑
          </button>
        </div>
      </footer>
    </div>
  );
}
