"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { Lines, Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

type StepKey = (typeof site.process.steps)[number]["key"];

const ICONS: Record<StepKey, React.ReactNode> = {
  discover: <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 4 4" />,
  design: <path d="M4 20l4-1 10-10-3-3L5 16l-1 4ZM13 6l3 3" />,
  build: <path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16" />,
  launch: <path d="M12 3c3 2 5 6 4 11l-4 3-4-3c-1-5 1-9 4-11Zm0 6v.01M8 14l-3 3 1 3 3-2M16 14l3 3-1 3-3-2" />,
  evolve: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
};

/** Small illustrated scene per step (pure SVG, theme-independent). */
function StepArt({ k }: { k: StepKey }) {
  const L = "rgb(var(--lime))";
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full">
      <rect width="320" height="240" fill="#0d0f0a" />
      <g stroke="rgba(255,255,255,.05)">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={i * 40} x2={i * 40} y1="0" y2="240" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} y1={i * 40} y2={i * 40} x1="0" x2="320" />
        ))}
      </g>
      {k === "discover" && (
        <g fill="none" strokeWidth="2">
          <rect x="130" y="30" width="60" height="30" rx="6" stroke={L} fill="rgba(200,255,46,.12)" />
          {[40, 130, 220].map((x, i) => (
            <g key={x}>
              <path d={`M160 60 V90 H${x + 30} V110`} stroke="rgba(255,255,255,.3)" />
              <rect x={x} y="110" width="60" height="28" rx="6" stroke="rgba(255,255,255,.4)" />
              {[0, 1].map((j) => (
                <g key={j}>
                  <path d={`M${x + 30} 138 V${158 + j * 34}`} stroke="rgba(255,255,255,.15)" />
                  <rect x={x + 10} y={158 + j * 34} width="40" height="20" rx="4" fill={i === 1 && j === 0 ? L : "rgba(255,255,255,.08)"} />
                </g>
              ))}
            </g>
          ))}
        </g>
      )}
      {k === "design" && (
        <g>
          <text x="36" y="120" fill="#EEEDE6" fontSize="88" fontWeight="700" fontFamily="Space Grotesk Variable, sans-serif">Aa</text>
          <text x="40" y="150" fill="rgba(255,255,255,.4)" fontSize="11" fontFamily="JetBrains Mono Variable, monospace">SPACE GROTESK / 700</text>
          {[L, "#EEEDE6", "#8B8F80", "#141610"].map((c, i) => (
            <rect key={c} x={190 + (i % 2) * 54} y={44 + Math.floor(i / 2) * 54} width="46" height="46" rx="10" fill={c} stroke="rgba(255,255,255,.15)" />
          ))}
          <rect x="40" y="176" width="240" height="34" rx="17" fill="none" stroke="rgba(255,255,255,.2)" />
          <rect x="44" y="180" width="110" height="26" rx="13" fill={L} />
        </g>
      )}
      {k === "build" && (
        <g fontFamily="JetBrains Mono Variable, monospace" fontSize="12">
          {[
            ["const", " api = route(", "#c792ea"],
            ["  await", " db.insert(lead)", "#c792ea"],
            ["  return", " json({ ok })", "#c792ea"],
            ["export", " default Page", "#c792ea"],
          ].map(([a, b, c], i) => (
            <text key={i} x="34" y={64 + i * 28}>
              <tspan fill={c}>{a}</tspan>
              <tspan fill="#EEEDE6">{b}</tspan>
            </text>
          ))}
          <rect x="34" y="176" width="252" height="34" rx="8" fill="rgba(200,255,46,.1)" stroke={L} />
          <text x="50" y="198" fill={L}>✓ typecheck  ✓ build  ✓ tests</text>
        </g>
      )}
      {k === "launch" && (
        <g fontFamily="JetBrains Mono Variable, monospace" fontSize="12">
          <text x="34" y="60" fill="rgba(255,255,255,.5)">$ deploy --prod</text>
          {["Building", "Optimising images", "Uploading", "Assigning domain"].map((t, i) => (
            <text key={t} x="34" y={90 + i * 22} fill="#EEEDE6">
              <tspan fill={L}>✓ </tspan>
              {t}
            </text>
          ))}
          <rect x="34" y="186" width="252" height="8" rx="4" fill="rgba(255,255,255,.08)" />
          <rect x="34" y="186" width="252" height="8" rx="4" fill={L} />
          <text x="34" y="216" fill={L}>● live</text>
        </g>
      )}
      {k === "evolve" && (
        <g>
          <path d="M30 190 L80 170 L120 178 L160 140 L200 150 L240 100 L290 60" fill="none" stroke={L} strokeWidth="3" strokeLinejoin="round" />
          <path d="M30 190 L80 170 L120 178 L160 140 L200 150 L240 100 L290 60 V210 H30Z" fill="rgba(200,255,46,.12)" />
          {[[80, 170], [160, 140], [240, 100], [290, 60]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="5" fill="#0d0f0a" stroke={L} strokeWidth="2" />
          ))}
          <rect x="190" y="26" width="96" height="26" rx="13" fill="rgba(200,255,46,.12)" stroke={L} />
          <text x="204" y="44" fill={L} fontSize="12" fontFamily="JetBrains Mono Variable, monospace">v2 shipped</text>
        </g>
      )}
    </svg>
  );
}

export function Process() {
  const steps = site.process.steps;
  const [active, setActive] = useState(0);
  const paused = useRef(false);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const n = steps.length;

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);

  useEffect(() => {
    const id = setInterval(() => !paused.current && setActive((a) => (a + 1) % n), 6000);
    return () => clearInterval(id);
  }, [n]);

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, moved: false };
  };
  const onUp = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
    drag.current = null;
  };

  return (
    <section
      id="process"
      className="relative overflow-hidden py-28 md:py-40"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[60vh] w-[80vw] -translate-x-1/2 opacity-[0.12] blur-3xl"
        style={{ background: "radial-gradient(circle, rgb(var(--lime)), transparent 65%)" }}
      />
      <Reveal className="relative mx-auto max-w-3xl px-5 text-center">
        <div className="fade-up">
          <SectionLabel>{site.process.label}</SectionLabel>
        </div>
        <h2 className="mt-6 text-[12vw] font-bold leading-[0.95] tracking-tight md:text-[5.6vw]">
          <Lines lines={[site.process.title[0], <span key="b" className="text-accent">{site.process.title[1]}</span>]} />
        </h2>
        <p className="fade-up mx-auto mt-6 max-w-md text-muted" style={{ ["--d" as string]: "200ms" }}>
          {site.process.subtitle}
        </p>
      </Reveal>

      {/* selector */}
      <div className="relative mt-14 flex justify-center gap-3 md:gap-4" role="tablist" aria-label="Process steps">
        {steps.map((s, i) => (
          <div key={s.key} className="relative flex flex-col items-center">
            <button
              role="tab"
              aria-selected={i === active}
              aria-label={s.title}
              onClick={() => go(i)}
              className={`grid h-12 w-12 place-items-center rounded-full border transition-all duration-500 ease-expo md:h-14 md:w-14 ${
                i === active ? "scale-110 border-accent bg-lime text-ink shadow-[0_0_30px_rgb(var(--lime)/.45)]" : "border-fg/15 text-fg/60 hover:border-fg/40 hover:text-fg"
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                {ICONS[s.key]}
              </svg>
            </button>
            <span
              className="label absolute top-full mt-3 whitespace-nowrap text-[0.6rem] text-fg transition-all duration-500"
              style={{ opacity: i === active ? 1 : 0, transform: i === active ? "none" : "translateY(-6px)" }}
            >
              {s.title}
            </span>
          </div>
        ))}
      </div>

      {/* carousel */}
      <div
        className="relative mt-16 h-[560px] touch-pan-y select-none sm:h-[440px] md:h-[400px]"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerLeave={() => (drag.current = null)}
        data-cursor="Drag"
      >
        {steps.map((s, i) => {
          let off = i - active;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const abs = Math.abs(off);
          return (
            <article
              key={s.key}
              onClick={() => off !== 0 && go(i)}
              className="corners absolute left-1/2 top-0 w-[min(860px,88vw)] p-3"
              style={{
                transform: `translateX(calc(-50% + ${off * 78}%)) scale(${off === 0 ? 1 : 0.86})`,
                opacity: abs > 1 ? 0 : off === 0 ? 1 : 0.32,
                filter: off === 0 ? "none" : "blur(2px)",
                zIndex: 10 - abs,
                transition: "transform 1s cubic-bezier(.19,1,.22,1), opacity .8s ease, filter .8s ease",
                pointerEvents: abs > 1 ? "none" : "auto",
                ["--c" as string]: off === 0 ? "rgb(var(--accent))" : "rgb(var(--fg) / .2)",
              }}
              aria-hidden={off !== 0}
            >
              <div className="grid overflow-hidden rounded-xl border hairline bg-bg-2 sm:grid-cols-[1fr_1.15fr]">
                <div className="relative aspect-[4/3] sm:aspect-auto">
                  <div className="absolute inset-0">
                    <StepArt k={s.key} />
                  </div>
                  <span className="absolute left-4 top-4 font-display text-5xl leading-none text-white/90">0{i + 1}</span>
                </div>
                <div className="flex flex-col justify-center p-6 md:p-10">
                  <p className="label text-accent">{s.kicker}</p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{s.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">{s.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.points.map((pt) => (
                      <li key={pt} className="rounded-full border hairline px-3 py-1 text-xs">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
