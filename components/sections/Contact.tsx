"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { useApp } from "../providers/AppProvider";
import { Logo } from "../ui/Logo";
import { Magnetic } from "../ui/Magnetic";
import { Lines, Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

/** Rotating 3D-ish emblem used as the contact visual. */
function Emblem() {
  return (
    <div className="relative mx-auto aspect-square w-[min(420px,80vw)]" style={{ perspective: 900 }}>
      <div className="absolute inset-0 rounded-full opacity-40 blur-3xl" style={{ background: "radial-gradient(circle, rgb(var(--lime) / .7), transparent 62%)" }} />
      <div className="absolute inset-[6%] rounded-full border border-fg/10" />
      <div className="spin-slow absolute inset-[14%] rounded-full border border-dashed border-accent/40" />
      <div className="absolute inset-[22%] rounded-full border border-fg/10" style={{ animation: "spin-slow 30s linear infinite reverse" }}>
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-lime shadow-[0_0_20px_rgb(var(--lime))]" />
      </div>
      <div className="float-y absolute inset-0 grid place-items-center">
        <div className="text-accent" style={{ animation: "emblem 10s ease-in-out infinite", transformStyle: "preserve-3d" }}>
          <Logo size={150} className="h-28 w-28 drop-shadow-[0_0_30px_rgb(var(--lime)/.5)] md:h-36 md:w-36" />
        </div>
      </div>
      <style>{`@keyframes emblem{0%,100%{transform:rotateY(-25deg) rotateX(8deg)}50%{transform:rotateY(25deg) rotateX(-8deg)}}`}</style>
    </div>
  );
}

export function Contact() {
  const { openContact } = useApp();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <section id="contact" className="relative py-28 md:py-40">
      <Reveal className="mx-auto max-w-4xl px-5 text-center">
        <div className="fade-up">
          <SectionLabel>{site.contact.label}</SectionLabel>
        </div>
        <h2 className="mt-6 text-[11vw] font-bold leading-[0.98] tracking-tight md:text-[5.2vw]">
          <Lines lines={[site.contact.title[0], <span key="b" className="text-accent">{site.contact.title[1]}</span>]} />
        </h2>
        <p className="fade-up mx-auto mt-6 max-w-md text-muted" style={{ ["--d" as string]: "200ms" }}>
          {site.contact.subtitle}
        </p>
      </Reveal>

      <div className="mx-auto mt-16 grid max-w-6xl items-center gap-12 px-5 md:mt-24 md:grid-cols-2 md:px-10">
        <Emblem />

        <Reveal>
          <div className="fade-up corners relative p-8 md:p-10">
            <p className="label flex items-center gap-2 text-accent">
              <span className="blink h-1.5 w-1.5 rounded-full bg-accent" /> Available for projects
            </p>
            <div className="mt-6 flex items-center justify-between gap-6">
              <h3 className="text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl">
                Got a project?
                <br />
                <span className="text-accent">Let’s build it.</span>
              </h3>
              <Magnetic strength={0.5}>
                <button
                  onClick={() => openContact()}
                  data-cursor="Write"
                  aria-label="Open the project inquiry form"
                  className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-fg text-bg transition-colors duration-300 hover:bg-lime hover:text-ink md:h-20 md:w-20"
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </button>
              </Magnetic>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {site.contact.projectTypes.slice(0, 5).map((t) => (
                <button
                  key={t}
                  onClick={() => openContact(t)}
                  className="label rounded-full border hairline px-3 py-1.5 text-[0.62rem] text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t hairline pt-6 text-sm text-muted">
              or write to
              <a href={`mailto:${site.email}`} className="text-fg underline decoration-accent/50 underline-offset-4 hover:text-accent">
                {site.email}
              </a>
              <button onClick={copy} className="label rounded-full bg-fg/5 px-2.5 py-1 text-[0.6rem] hover:text-accent">
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
