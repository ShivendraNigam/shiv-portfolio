/* eslint-disable @next/next/no-img-element */
import type { Project } from "@/lib/db/types";

type VisualProject = Pick<Project, "slug" | "title" | "tagline" | "accent" | "layout" | "image_url" | "video_url">;

/** Small deterministic PRNG so each project's generated chart/heatmap is stable. */
function rng(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const bar = (w: string, o = 0.14, h = "0.9cqw") => (
  <span className="block rounded-full" style={{ width: w, height: h, background: `rgb(255 255 255 / ${o})` }} />
);

function Chrome({ slug }: { slug: string }) {
  return (
    <div className="flex items-center gap-[0.8cqw] border-b border-white/10 px-[1.6cqw]" style={{ height: "5.5cqw" }}>
      <span className="h-[1.1cqw] w-[1.1cqw] rounded-full bg-[#ff5f57]" />
      <span className="h-[1.1cqw] w-[1.1cqw] rounded-full bg-[#febc2e]" />
      <span className="h-[1.1cqw] w-[1.1cqw] rounded-full bg-[#28c840]" />
      <span className="ml-[2cqw] flex h-[3cqw] flex-1 items-center rounded-[0.8cqw] bg-white/5 px-[1.4cqw] font-mono text-[1.4cqw] text-white/40">
        {slug.replace(/-/g, "")}.com
      </span>
    </div>
  );
}

function Dashboard({ p }: { p: VisualProject }) {
  const r = rng(p.slug);
  const pts = Array.from({ length: 24 }, (_, i) => {
    const trend = i / 23;
    return 70 - trend * 45 - Math.sin(i * 0.9 + r() * 3) * 8 - r() * 8;
  });
  const line = pts.map((y, i) => `${(i / 23) * 100},${y}`).join(" ");
  const kpis = ["+18.4%", "₹ 2.4k Cr", "142", "0.84"];
  return (
    <div className="flex h-full">
      <aside className="flex w-[17%] flex-col gap-[1.6cqw] border-r border-white/10 p-[1.8cqw]">
        <div className="flex items-center gap-[0.8cqw]">
          <span className="h-[2.4cqw] w-[2.4cqw] rotate-45 rounded-[0.4cqw]" style={{ background: "var(--pa)" }} />
          <span className="truncate text-[1.5cqw] font-semibold text-white/90">{p.title}</span>
        </div>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex items-center gap-[0.8cqw] rounded-[0.6cqw] px-[0.8cqw] py-[0.7cqw]" style={{ background: i === 0 ? "color-mix(in srgb, var(--pa) 18%, transparent)" : undefined }}>
            <span className="h-[1.2cqw] w-[1.2cqw] rounded-[0.3cqw]" style={{ background: i === 0 ? "var(--pa)" : "rgb(255 255 255 / .18)" }} />
            {bar(`${50 + r() * 40}%`, i === 0 ? 0.5 : 0.12)}
          </div>
        ))}
      </aside>
      <main className="flex flex-1 flex-col gap-[1.6cqw] p-[2.2cqw]">
        <div className="flex items-center justify-between">
          <span className="text-[2.4cqw] font-semibold text-white">Overview</span>
          <span className="rounded-full px-[1.4cqw] py-[0.5cqw] text-[1.2cqw] font-medium text-black" style={{ background: "var(--pa)" }}>
            Live
          </span>
        </div>
        <div className="grid grid-cols-4 gap-[1.2cqw]">
          {kpis.map((k, i) => (
            <div key={i} className="rounded-[1cqw] border border-white/10 bg-white/[0.03] p-[1.2cqw]">
              {bar("55%", 0.16, "0.7cqw")}
              <div className="mt-[0.9cqw] text-[2cqw] font-semibold" style={{ color: i === 0 ? "var(--pa)" : "rgb(255 255 255 / .85)" }}>
                {k}
              </div>
            </div>
          ))}
        </div>
        <div className="relative flex-1 rounded-[1cqw] border border-white/10 bg-white/[0.02] p-[1.4cqw]">
          <svg viewBox="0 0 100 80" preserveAspectRatio="none" className="h-full w-full overflow-visible">
            <defs>
              <linearGradient id={`g-${p.slug}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={p.accent} stopOpacity=".45" />
                <stop offset="1" stopColor={p.accent} stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 40, 60].map((y) => (
              <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="white" strokeOpacity=".06" strokeWidth=".3" />
            ))}
            <polygon points={`0,80 ${line} 100,80`} fill={`url(#g-${p.slug})`} />
            <polyline points={line} fill="none" stroke={p.accent} strokeWidth=".9" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2 }} />
          </svg>
        </div>
        <div className="flex flex-col gap-[0.9cqw]">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="flex items-center gap-[1.4cqw] border-t border-white/5 pt-[0.9cqw]">
              <span className="h-[1.4cqw] w-[1.4cqw] rounded-full" style={{ background: i === 0 ? "var(--pa)" : "rgb(255 255 255 / .2)" }} />
              {bar(`${25 + r() * 20}%`, 0.2)}
              <span className="ml-auto">{bar(`${4 + r() * 4}cqw`, 0.12)}</span>
              {bar(`${5 + r() * 3}cqw`, 0.3)}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

function Landing({ p }: { p: VisualProject }) {
  return (
    <div className="flex h-full flex-col p-[2.4cqw]">
      <div className="flex items-center gap-[2cqw]">
        <span className="h-[2.2cqw] w-[2.2cqw] rotate-45 rounded-[0.4cqw]" style={{ background: "var(--pa)" }} />
        <span className="text-[1.6cqw] font-semibold text-white">{p.title}</span>
        <div className="ml-auto flex gap-[1.6cqw]">
          {[5, 6, 4, 5].map((w, i) => (
            <span key={i}>{bar(`${w}cqw`, 0.2, "0.8cqw")}</span>
          ))}
        </div>
        <span className="rounded-full px-[1.6cqw] py-[0.6cqw] text-[1.2cqw] font-semibold text-black" style={{ background: "var(--pa)" }}>
          Get started
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[1.15fr_1fr] items-center gap-[3cqw]">
        <div>
          <span className="mb-[1.4cqw] inline-block rounded-full border px-[1.2cqw] py-[0.4cqw] text-[1.1cqw]" style={{ borderColor: "color-mix(in srgb, var(--pa) 50%, transparent)", color: "var(--pa)" }}>
            ● New
          </span>
          <div className="text-[3.8cqw] font-bold leading-[1.05] tracking-tight text-white">{p.tagline}</div>
          <div className="mt-[1.6cqw] flex flex-col gap-[0.8cqw]">
            {bar("80%", 0.14)}
            {bar("60%", 0.14)}
          </div>
          <div className="mt-[2cqw] flex gap-[1cqw]">
            <span className="h-[3.6cqw] w-[13cqw] rounded-full" style={{ background: "var(--pa)" }} />
            <span className="h-[3.6cqw] w-[11cqw] rounded-full border border-white/25" />
          </div>
        </div>
        <div className="relative aspect-square">
          <div className="absolute inset-[8%] rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--pa) 90%, white), var(--pa) 35%, color-mix(in srgb, var(--pa) 25%, black) 75%)" }} />
          <div className="absolute inset-0 rounded-full border border-white/15" />
          <div className="absolute inset-[-8%] rounded-full border border-dashed border-white/10" />
          <div className="absolute -left-[6%] bottom-[10%] rounded-[1cqw] border border-white/15 bg-black/60 p-[1.2cqw] backdrop-blur">
            <div className="text-[1.1cqw] text-white/50">Growth</div>
            <div className="text-[2cqw] font-semibold" style={{ color: "var(--pa)" }}>
              ↗ 32%
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-[1.4cqw]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-[1cqw] border border-white/10 bg-white/[0.03] p-[1.4cqw]">
            <span className="mb-[1cqw] block h-[2.4cqw] w-[2.4cqw] rounded-[0.6cqw]" style={{ background: i === 0 ? "var(--pa)" : "rgb(255 255 255 / .12)" }} />
            {bar("70%", 0.25)}
            <div className="mt-[0.7cqw]">{bar("90%", 0.1, "0.7cqw")}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Report({ p }: { p: VisualProject }) {
  const r = rng(p.slug + "h");
  return (
    <div className="flex h-full flex-col gap-[1.6cqw] p-[2.4cqw]">
      <div className="flex items-end justify-between rounded-[1cqw] p-[2cqw] text-black" style={{ background: "var(--pa)" }}>
        <div>
          <div className="text-[1.2cqw] font-semibold uppercase tracking-widest opacity-70">Monthly report</div>
          <div className="text-[3.2cqw] font-bold leading-none">{p.title}</div>
        </div>
        <div className="text-right text-[1.3cqw] font-semibold opacity-70">Vol. 12</div>
      </div>
      <div className="grid grid-cols-3 gap-[1.2cqw]">
        {["Top performer", "Category avg", "Funds tracked"].map((l, i) => (
          <div key={l} className="rounded-[1cqw] border border-white/10 p-[1.2cqw]">
            <div className="text-[1.1cqw] text-white/45">{l}</div>
            <div className="text-[2.2cqw] font-semibold" style={{ color: i === 0 ? "var(--pa)" : "white" }}>
              {["+4.8%", "+1.9%", "40+"][i]}
            </div>
          </div>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-12 gap-[0.5cqw]">
        {Array.from({ length: 72 }, (_, i) => {
          const v = r();
          return <span key={i} className="rounded-[0.3cqw]" style={{ background: v > 0.3 ? p.accent : "#ff6b6b", opacity: 0.15 + v * 0.75 }} />;
        })}
      </div>
      <div className="flex flex-col gap-[0.8cqw]">
        {[0, 1].map((i) => (
          <div key={i} className="flex items-center gap-[1.2cqw]">
            {bar("30%", 0.2)}
            <span className="ml-auto">{bar("8cqw", 0.12)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Email({ p }: { p: VisualProject }) {
  return (
    <div className="flex h-full">
      <div className="flex w-[32%] flex-col border-r border-white/10">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex gap-[1cqw] border-b border-white/5 p-[1.4cqw]" style={{ background: i === 0 ? "color-mix(in srgb, var(--pa) 14%, transparent)" : undefined }}>
            <span className="h-[2.6cqw] w-[2.6cqw] shrink-0 rounded-full" style={{ background: i === 0 ? "var(--pa)" : "rgb(255 255 255 / .12)" }} />
            <div className="flex flex-1 flex-col gap-[0.6cqw]">
              {bar("70%", i === 0 ? 0.5 : 0.18, "0.8cqw")}
              {bar("90%", 0.08, "0.7cqw")}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col items-center overflow-hidden bg-white/[0.02] p-[2cqw]">
        <div className="w-[78%] overflow-hidden rounded-[1cqw] bg-[#f6f4ee] text-black">
          <div className="p-[2.4cqw]" style={{ background: "linear-gradient(135deg, var(--pa), color-mix(in srgb, var(--pa) 40%, black))" }}>
            <div className="text-[1.1cqw] font-semibold uppercase tracking-widest opacity-70">Announcing</div>
            <div className="text-[3cqw] font-bold leading-tight">Something new is here</div>
          </div>
          <div className="flex flex-col gap-[0.8cqw] p-[2.2cqw]">
            {["90%", "80%", "85%", "50%"].map((w, i) => (
              <span key={i} className="block h-[0.9cqw] rounded-full bg-black/15" style={{ width: w }} />
            ))}
            <span className="mt-[1cqw] h-[3.4cqw] w-[14cqw] rounded-full" style={{ background: "var(--pa)" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Phone({ p, offset = 0 }: { p: VisualProject; offset?: number }) {
  return (
    <div
      className="relative aspect-[9/19] w-[30%] overflow-hidden rounded-[4cqw] border-[0.6cqw] border-[#1d1f19] bg-[#0f110c] shadow-2xl"
      style={{ transform: `translateY(${offset}%) rotate(${offset / 3}deg)` }}
    >
      <div className="mx-auto mt-[1.2cqw] h-[1.6cqw] w-[30%] rounded-full bg-black" />
      <div className="flex flex-col gap-[1.6cqw] p-[2.2cqw]">
        <div className="flex items-center justify-between">
          <span className="text-[1.8cqw] font-semibold text-white">{p.title.split(" ")[0]}</span>
          <span className="h-[2.4cqw] w-[2.4cqw] rounded-full" style={{ background: "var(--pa)" }} />
        </div>
        <div className="aspect-[4/3] rounded-[2cqw]" style={{ background: "radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--pa) 80%, white), color-mix(in srgb, var(--pa) 30%, black))" }} />
        {bar("80%", 0.3, "1.2cqw")}
        {bar("60%", 0.12)}
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-[1.2cqw] rounded-[1.4cqw] bg-white/[0.05] p-[1.4cqw]">
            <span className="h-[3cqw] w-[3cqw] rounded-[0.8cqw]" style={{ background: i === 0 ? "var(--pa)" : "rgb(255 255 255 / .12)" }} />
            <div className="flex flex-1 flex-col gap-[0.6cqw]">
              {bar("80%", 0.25)}
              {bar("50%", 0.1)}
            </div>
          </div>
        ))}
        <span className="mt-[1cqw] h-[4.4cqw] rounded-full" style={{ background: "var(--pa)" }} />
      </div>
    </div>
  );
}

export function ProjectVisual({
  project: p,
  variant = "card",
  priority = false,
}: {
  project: VisualProject;
  variant?: "reel" | "card";
  priority?: boolean;
}) {
  const style = { ["--pa" as string]: p.accent } as React.CSSProperties;

  if (p.video_url) {
    return (
      <video className="absolute inset-0 h-full w-full object-cover" src={p.video_url} autoPlay muted loop playsInline preload={priority ? "auto" : "metadata"} />
    );
  }
  if (p.image_url) {
    return <img src={p.image_url} alt={p.title} className="absolute inset-0 h-full w-full object-cover" loading={priority ? "eager" : "lazy"} />;
  }

  const reel = variant === "reel";
  const isPhone = p.layout === "mobile";

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0b0c09]" style={style} aria-hidden>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 70% at 72% 28%, color-mix(in srgb, var(--pa) 34%, transparent), transparent 62%), radial-gradient(70% 60% at 8% 100%, color-mix(in srgb, var(--pa) 16%, transparent), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: "linear-gradient(rgb(255 255 255 / .04) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / .04) 1px, transparent 1px)",
          backgroundSize: reel ? "80px 80px" : "40px 40px",
          maskImage: "radial-gradient(circle at 70% 40%, black, transparent 75%)",
        }}
      />

      {isPhone ? (
        <div
          className={`absolute flex items-start justify-center gap-[4%] ${reel ? "right-[4%] top-[10%] w-[58%]" : "inset-x-[6%] top-[12%]"}`}
          style={{ containerType: "inline-size", animation: reel ? "kenburns 14s ease-out both" : undefined }}
        >
          <Phone p={p} offset={8} />
          <Phone p={p} offset={-4} />
          <Phone p={p} offset={12} />
        </div>
      ) : (
        <div
          className={reel ? "absolute right-[3%] top-[13%] w-[64%]" : "absolute inset-x-[7%] top-[11%]"}
          style={{
            perspective: reel ? "1800px" : undefined,
            animation: reel ? "kenburns 14s ease-out both" : undefined,
          }}
        >
          <div
            className="aspect-[16/10] overflow-hidden rounded-[1.4cqw] border border-white/15 bg-[#0e100b]/95 shadow-[0_40px_120px_-20px_rgba(0,0,0,.8)]"
            style={{
              containerType: "inline-size",
              transform: reel ? "rotateY(-14deg) rotateX(7deg) rotateZ(1deg)" : undefined,
              transformOrigin: "left center",
            }}
          >
            <div className="flex h-full flex-col" style={{ containerType: "inline-size" }}>
              <Chrome slug={p.slug} />
              <div className="relative flex-1 overflow-hidden">
                {p.layout === "dashboard" && <Dashboard p={p} />}
                {p.layout === "landing" && <Landing p={p} />}
                {p.layout === "report" && <Report p={p} />}
                {p.layout === "email" && <Email p={p} />}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
