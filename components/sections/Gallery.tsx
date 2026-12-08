"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/lib/db/types";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { site } from "@/lib/site";
import { ProjectVisual } from "../ProjectVisual";
import { Lines, Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

function Card({ p, wide }: { p: Project; wide?: boolean }) {
  const Tag = p.live_url ? "a" : "div";
  return (
    <Reveal className={wide ? "sm:col-span-2" : ""} threshold={0.15}>
      <Tag
        {...(p.live_url ? { href: p.live_url, target: "_blank", rel: "noreferrer" } : {})}
        data-cursor={p.live_url ? "Visit" : "View"}
        className="fade-up group corners block p-2"
        style={{ ["--c" as string]: "rgb(var(--accent) / .7)" }}
      >
        <div className={`relative overflow-hidden rounded-lg ${wide ? "aspect-[16/8]" : "aspect-[16/11]"}`}>
          <div className="absolute inset-0 transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.06]">
            <ProjectVisual project={p} variant="card" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {p.live_url && (
            <span className="absolute right-3 top-3 grid h-9 w-9 -translate-y-2 place-items-center rounded-full bg-lime text-ink opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
              ↗
            </span>
          )}
        </div>
        <div className="flex items-start justify-between gap-4 px-1 pb-1 pt-4">
          <div>
            <h4 className="text-lg font-semibold tracking-tight md:text-xl">{p.title}</h4>
            <p className="mt-1 text-sm text-muted">{p.tagline}</p>
          </div>
          <span className="label shrink-0 pt-1.5 text-muted">{p.year}</span>
        </div>
        <ul className="flex flex-wrap gap-1.5 px-1 pb-2 pt-2">
          {p.stack.slice(0, 4).map((s) => (
            <li key={s} className="rounded-full bg-fg/5 px-2.5 py-0.5 text-[11px] text-fg/70">
              {s}
            </li>
          ))}
        </ul>
      </Tag>
    </Reveal>
  );
}

export function Gallery({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".cat-row").forEach((row) => {
        const fill = row.querySelector(".cat-fill");
        const dot = row.querySelector(".cat-dot");
        const name = row.querySelector(".cat-name");
        gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: row, start: "top 60%", end: "bottom 60%", scrub: true } });
        ScrollTrigger.create({
          trigger: row,
          start: "top 60%",
          end: "bottom 60%",
          toggleClass: { targets: [dot!, name!], className: "is-active" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, [projects]);

  const { gallery } = site;

  return (
    <section ref={root} id="archive" className="relative py-28 md:py-40">
      <Reveal className="mx-auto max-w-3xl px-5 text-center">
        <div className="fade-up">
          <SectionLabel>{gallery.label}</SectionLabel>
        </div>
        <h2 className="mt-6 text-[13vw] font-bold leading-[0.95] tracking-tight md:text-[6vw]">
          <Lines lines={[gallery.title[0], <span key="a" className="text-accent">{gallery.title[1]}</span>]} />
        </h2>
        <p className="fade-up mx-auto mt-6 max-w-md text-muted" style={{ ["--d" as string]: "200ms" }}>
          {gallery.subtitle}
        </p>
      </Reveal>

      <div className="mx-auto mt-20 max-w-7xl px-5 md:mt-28 md:px-10">
        {gallery.categories.map((cat) => {
          const items = projects.filter((p) => p.category === cat.key);
          if (!items.length) return null;
          return (
            <div key={cat.key} className="cat-row relative grid gap-8 pb-24 md:grid-cols-[300px_1fr] md:gap-14 md:pb-36">
              {/* sticky rail */}
              <div className="relative">
                <div className="sticky top-[30vh] flex items-start gap-5">
                  <div className="relative hidden h-[40vh] w-px bg-fg/10 md:block">
                    <span className="cat-fill absolute inset-0 origin-top bg-accent" />
                    <span className="cat-dot absolute -left-[5px] top-0 h-[11px] w-[11px] rounded-full border border-fg/30 bg-bg transition-all duration-500 [&.is-active]:border-accent [&.is-active]:bg-accent [&.is-active]:shadow-[0_0_20px_rgb(var(--lime)/.6)]" />
                  </div>
                  <h3 className="cat-name text-3xl font-semibold leading-tight tracking-tight text-fg/35 transition-colors duration-700 md:text-[2.1rem] [&.is-active]:text-fg">
                    {cat.name[0]}
                    <br />
                    {cat.name[1]}
                  </h3>
                </div>
              </div>

              <div>
                <Reveal className="mb-10 max-w-xl">
                  <h4 className="fade-up text-xl font-medium md:text-2xl">{cat.heading}</h4>
                  <p className="fade-up mt-3 text-muted" style={{ ["--d" as string]: "120ms" }}>
                    {cat.text}
                  </p>
                </Reveal>
                <div className="grid gap-6 sm:grid-cols-2">
                  {items.map((p, i) => (
                    <Card key={p.id} p={p} wide={i === 0 && items.length % 2 === 1} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
