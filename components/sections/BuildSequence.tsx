"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger, clamp, easeOutCubic, lerp, range } from "@/lib/gsap";

/**
 * "Scroll to build" — a canvas scene where scattered blocks fly together into a
 * website, get styled, and the camera dives in. Fully scroll-scrubbed.
 */

type Kind = "logo" | "link" | "cta" | "h1" | "h2" | "text" | "btn" | "btn2" | "image" | "card" | "chip";
interface Block {
  k: Kind;
  tx: number; ty: number; tw: number; th: number; // target (0..1 inside window)
  sx: number; sy: number; ss: number; sr: number; // start (0..1 of screen), scale, rotation
  d: number; // stagger delay
}

const LAYOUT: Array<[Kind, number, number, number, number]> = [
  ["logo", 0.04, 0.07, 0.1, 0.045],
  ["link", 0.5, 0.082, 0.06, 0.022], ["link", 0.58, 0.082, 0.06, 0.022], ["link", 0.66, 0.082, 0.06, 0.022], ["link", 0.74, 0.082, 0.05, 0.022],
  ["cta", 0.84, 0.065, 0.12, 0.055],
  ["chip", 0.06, 0.2, 0.1, 0.035],
  ["h1", 0.06, 0.26, 0.46, 0.09], ["h2", 0.06, 0.36, 0.38, 0.09],
  ["text", 0.06, 0.49, 0.4, 0.022], ["text", 0.06, 0.53, 0.3, 0.022],
  ["btn", 0.06, 0.6, 0.15, 0.065], ["btn2", 0.23, 0.6, 0.13, 0.065],
  ["image", 0.58, 0.18, 0.37, 0.48],
  ["card", 0.04, 0.73, 0.29, 0.21], ["card", 0.355, 0.73, 0.29, 0.21], ["card", 0.67, 0.73, 0.29, 0.21],
];

const PHASES = ["Idea", "Structure", "Style", "Launch"];

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(x, y, w, h, rad) : ctx.rect(x, y, w, h);
}

export function BuildSequence() {
  const wrap = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let W = 0, H = 0, dpr = 1;
    let raf = 0, running = false, cur = 0, lastPhase = -1;

    // deterministic-ish setup
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    const blocks: Block[] = LAYOUT.map(([k, tx, ty, tw, th], i) => {
      const a = rnd() * Math.PI * 2;
      const r = 0.28 + rnd() * 0.42;
      return {
        k, tx, ty, tw, th,
        sx: 0.5 + Math.cos(a) * r, sy: 0.5 + Math.sin(a) * r * 0.85,
        ss: 0.55 + rnd() * 0.9, sr: (rnd() - 0.5) * 1.6,
        d: (i / LAYOUT.length) * 0.42 + rnd() * 0.04,
      };
    });
    const stars = Array.from({ length: 90 }, () => ({ x: rnd(), y: rnd(), r: 0.4 + rnd() * 1.2, p: rnd() * 6 }));

    let bgRGB = "10 11 8";
    const readTheme = () => {
      bgRGB = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || bgRGB;
    };
    readTheme();
    const mo = new MutationObserver(readTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width; H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const LIME = "200,255,46";

    const draw = (p: number, t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const b = range(p, 0.05, 0.56); // build
      const s = range(p, 0.5, 0.72); // style
      const z = range(p, 0.78, 1); // zoom

      // ── background
      ctx.fillStyle = "#0b0c09";
      ctx.fillRect(0, 0, W, H);

      const g = ctx.createRadialGradient(W / 2, -H * 0.15, 0, W / 2, -H * 0.15, H * 1.3);
      g.addColorStop(0, `rgba(${LIME},0.16)`);
      g.addColorStop(0.5, `rgba(${LIME},0.04)`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // light column
      const col = ctx.createLinearGradient(W * 0.38, 0, W * 0.62, 0);
      col.addColorStop(0, "rgba(0,0,0,0)");
      col.addColorStop(0.5, `rgba(${LIME},0.05)`);
      col.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = col;
      ctx.fillRect(W * 0.38, 0, W * 0.24, H);

      // dials (gear-like rings)
      const dial = (cx: number, cy: number, R: number, rot: number, count: number, alpha: number) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.strokeStyle = `rgba(${LIME},${alpha})`;
        ctx.lineWidth = 1;
        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2;
          const long = i % 5 === 0;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * R, Math.sin(a) * R);
          ctx.lineTo(Math.cos(a) * (R - (long ? 26 : 12)), Math.sin(a) * (R - (long ? 26 : 12)));
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(0, 0, R - 40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      };
      dial(W * 0.04, H * 0.62, H * 0.56, p * Math.PI * 1.4 + t * 0.03, 120, 0.13);
      dial(W * 0.97, H * 0.12, H * 0.32, -p * Math.PI * 2 - t * 0.05, 80, 0.09);

      for (const st of stars) {
        ctx.fillStyle = `rgba(238,237,230,${0.15 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.4 + st.p))})`;
        ctx.beginPath();
        ctx.arc(st.x * W, st.y * H, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // ── window geometry
      const ww = Math.min(W * 0.74, H * 1.25);
      const wh = ww * 0.6;
      const wx = (W - ww) / 2;
      const wy = (H - wh) / 2 + H * 0.02;

      // camera dive
      const zoomE = z * z * z;
      const focusX = wx + ww * 0.765, focusY = wy + wh * 0.42;
      const scale = 1 + zoomE * 9;
      ctx.save();
      ctx.translate(focusX, focusY);
      ctx.scale(scale, scale);
      ctx.translate(-focusX, -focusY);

      // window frame
      const fa = range(b, 0.5, 0.95);
      if (fa > 0) {
        ctx.globalAlpha = fa;
        rr(ctx, wx, wy, ww, wh, 16);
        ctx.fillStyle = "rgba(14,16,11,0.92)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.14)";
        ctx.lineWidth = 1;
        ctx.stroke();
        // chrome
        ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => {
          ctx.fillStyle = c;
          ctx.beginPath();
          ctx.arc(wx + 18 + i * 14, wy + 14, 4, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }

      // blocks
      blocks.forEach((bl, i) => {
        const lp = easeOutCubic(range(b, bl.d, bl.d + 0.5));
        const driftX = Math.sin(t * 0.7 + i * 1.7) * 14 * (1 - lp);
        const driftY = Math.cos(t * 0.6 + i * 1.3) * 12 * (1 - lp);
        const tw = bl.tw * ww, th = bl.th * wh;
        const w = lerp(tw * bl.ss, tw, lp);
        const h = lerp(th * bl.ss, th, lp);
        const cx = lerp(bl.sx * W, wx + bl.tx * ww + tw / 2, lp) + driftX;
        const cy = lerp(bl.sy * H, wy + bl.ty * wh + th / 2, lp) + driftY;
        const rot = lerp(bl.sr, 0, lp);
        const radius = bl.k === "card" || bl.k === "image" ? 12 : h / 2;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);

        // wireframe
        if (s < 1) {
          ctx.globalAlpha = 1 - s;
          rr(ctx, -w / 2, -h / 2, w, h, radius);
          ctx.fillStyle = `rgba(${LIME},0.05)`;
          ctx.fill();
          ctx.setLineDash(lp < 1 ? [5, 5] : []);
          ctx.strokeStyle = `rgba(${LIME},${0.35 + 0.4 * lp})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // styled
        if (s > 0) {
          ctx.globalAlpha = s;
          rr(ctx, -w / 2, -h / 2, w, h, radius);
          switch (bl.k) {
            case "cta":
            case "btn":
            case "logo":
              ctx.fillStyle = `rgb(${LIME})`;
              ctx.fill();
              break;
            case "btn2":
            case "chip":
              ctx.strokeStyle = bl.k === "chip" ? `rgba(${LIME},.7)` : "rgba(255,255,255,.35)";
              ctx.lineWidth = 1.2;
              ctx.stroke();
              break;
            case "image": {
              const ig = ctx.createRadialGradient(-w * 0.15, -h * 0.2, 0, 0, 0, Math.max(w, h) * 0.75);
              ig.addColorStop(0, "rgb(230,255,160)");
              ig.addColorStop(0.35, `rgb(${LIME})`);
              ig.addColorStop(1, "rgb(28,38,6)");
              ctx.fillStyle = ig;
              ctx.fill();
              ctx.strokeStyle = "rgba(255,255,255,.2)";
              ctx.stroke();
              break;
            }
            case "card":
              ctx.fillStyle = "rgba(255,255,255,.05)";
              ctx.fill();
              ctx.strokeStyle = "rgba(255,255,255,.12)";
              ctx.stroke();
              // inner lines
              ctx.fillStyle = `rgba(${LIME},.9)`;
              rr(ctx, -w / 2 + 14, -h / 2 + 14, 22, 22, 6);
              ctx.fill();
              ctx.fillStyle = "rgba(255,255,255,.3)";
              rr(ctx, -w / 2 + 14, -h / 2 + 48, w * 0.6, 7, 4);
              ctx.fill();
              ctx.fillStyle = "rgba(255,255,255,.12)";
              rr(ctx, -w / 2 + 14, -h / 2 + 62, w * 0.78, 6, 3);
              ctx.fill();
              break;
            case "h1":
            case "h2": {
              const fs = h * 0.95;
              ctx.font = `700 ${fs}px "Space Grotesk Variable", system-ui, sans-serif`;
              ctx.textBaseline = "middle";
              ctx.fillStyle = bl.k === "h1" ? "#EEEDE6" : `rgb(${LIME})`;
              ctx.fillText(bl.k === "h1" ? "Your idea," : "shipped right.", -w / 2, 2);
              break;
            }
            case "link":
            case "text":
              ctx.fillStyle = "rgba(255,255,255,.22)";
              ctx.fill();
              break;
          }
        }
        ctx.restore();
      });
      ctx.globalAlpha = 1;
      ctx.restore();

      // speed lines during the dive
      const sl = z * (1 - z) * 4;
      if (sl > 0.01) {
        ctx.save();
        ctx.translate(W / 2, H / 2);
        ctx.strokeStyle = `rgba(${LIME},${0.25 * sl})`;
        for (let i = 0; i < 60; i++) {
          const a = (i / 60) * Math.PI * 2 + i;
          const r1 = (0.25 + ((i * 37) % 10) / 20) * Math.max(W, H);
          ctx.lineWidth = 1 + (i % 3);
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * r1 * (1 - z * 0.5), Math.sin(a) * r1 * (1 - z * 0.5));
          ctx.lineTo(Math.cos(a) * r1 * 1.6, Math.sin(a) * r1 * 1.6);
          ctx.stroke();
        }
        ctx.restore();
      }

      // fade into next section
      const fade = range(z, 0.45, 1);
      if (fade > 0) {
        ctx.fillStyle = `rgba(${bgRGB.split(/\s+/).join(",")},${fade})`;
        ctx.fillRect(0, 0, W, H);
      }

      // DOM bits (no React re-render per frame)
      if (pctRef.current) pctRef.current.textContent = String(Math.round(p * 100)).padStart(2, "0");
      if (hintRef.current) hintRef.current.style.opacity = String(1 - range(p, 0.01, 0.07));
      const ph = p < 0.05 ? 0 : b < 1 ? 1 : s < 1 ? 2 : 3;
      if (ph !== lastPhase) {
        lastPhase = ph;
        setPhase(ph);
      }
    };

    const loop = (now: number) => {
      cur += (target.current - cur) * 0.12;
      if (Math.abs(target.current - cur) < 0.0005) cur = target.current;
      draw(clamp(cur), now / 1000);
      if (running) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        raf = requestAnimationFrame(loop);
      } else if (!e.isIntersecting) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);
    draw(0, 0);

    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => (target.current = self.progress),
    });

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      st.kill();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section ref={wrap} className="relative h-[420vh]" aria-label="How a project comes together">
      <div className="sticky top-0 h-[100svh] overflow-hidden text-white">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        <div className="pointer-events-none absolute left-5 top-24 md:left-10 md:top-28">
          <p className="label text-white/50">The craft</p>
          <p className="mt-1 text-lg font-bold uppercase tracking-tight md:text-2xl">From idea to launch</p>
        </div>

        <div className="pointer-events-none absolute right-5 top-24 text-right font-mono text-xs text-white/60 md:right-10 md:top-28">
          compiling… <span ref={pctRef} className="text-lime">00</span>%
        </div>

        <ol className="pointer-events-none absolute bottom-8 left-5 flex gap-4 md:left-10 md:gap-8">
          {PHASES.map((ph, i) => (
            <li key={ph} className="label flex items-center gap-2 transition-colors duration-500" style={{ color: i === phase ? "rgb(var(--lime))" : i < phase ? "rgb(255 255 255 / .6)" : "rgb(255 255 255 / .25)" }}>
              <span>0{i + 1}</span>
              <span className="hidden sm:inline">{ph}</span>
            </li>
          ))}
        </ol>

        <div ref={hintRef} className="pointer-events-none absolute inset-x-0 bottom-20 flex flex-col items-center gap-3">
          <span className="label text-white/60">Scroll to build</span>
          <span className="relative block h-10 w-px overflow-hidden bg-white/10">
            <span className="scroll-cue absolute inset-0 bg-lime" />
          </span>
        </div>
      </div>
    </section>
  );
}
