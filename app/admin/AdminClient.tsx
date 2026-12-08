"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { Inquiry, InquiryStatus } from "@/lib/db/types";

export function AdminLogin() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: pw }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (res.ok) router.refresh();
    else setErr(data.error || "Login failed");
  };

  return (
    <form onSubmit={submit} className="space-y-6">
      <h1 className="text-4xl font-bold tracking-tight">
        Inbox <span className="text-accent">login</span>
      </h1>
      <input
        type="password"
        value={pw}
        onChange={(e) => setPw(e.target.value)}
        placeholder="Admin password"
        autoFocus
        className="w-full rounded-xl border hairline bg-bg-2 px-4 py-3 outline-none focus:border-accent"
      />
      {err && <p className="text-sm text-red-400">{err}</p>}
      <button disabled={busy} className="w-full rounded-full bg-lime py-3 font-semibold text-ink disabled:opacity-60">
        {busy ? "Checking…" : "Enter"}
      </button>
    </form>
  );
}

const STATUSES: InquiryStatus[] = ["new", "replied", "archived"];

export function AdminInbox({ initial, storage }: { initial: Inquiry[]; storage: string }) {
  const router = useRouter();
  const [rows, setRows] = useState(initial);
  const [filter, setFilter] = useState<InquiryStatus | "all">("all");
  const [open, setOpen] = useState<string | null>(null);

  const shown = useMemo(() => (filter === "all" ? rows : rows.filter((r) => r.status === filter)), [rows, filter]);
  const counts = useMemo(() => Object.fromEntries(STATUSES.map((s) => [s, rows.filter((r) => r.status === s).length])), [rows]);

  const update = async (id: string, status: InquiryStatus) => {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));
    await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Project <span className="text-accent">inquiries</span>
          </h1>
          <p className="label mt-3 text-muted">Storage: {storage}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => router.refresh()} className="rounded-full border hairline px-4 py-2 text-sm hover:border-accent">
            Refresh
          </button>
          <button onClick={logout} className="rounded-full border hairline px-4 py-2 text-sm hover:border-accent">
            Log out
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {(["all", ...STATUSES] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`label rounded-full px-3 py-1.5 ${filter === s ? "bg-lime text-ink" : "border hairline text-muted"}`}
          >
            {s} {s === "all" ? rows.length : counts[s]}
          </button>
        ))}
      </div>

      <div className="mt-6 divide-y divide-fg/10 rounded-2xl border hairline">
        {shown.length === 0 && <p className="p-8 text-center text-muted">No inquiries here yet.</p>}
        {shown.map((r) => (
          <div key={r.id} className="p-5">
            <button onClick={() => setOpen(open === r.id ? null : r.id)} className="flex w-full flex-wrap items-center gap-x-6 gap-y-2 text-left">
              <span className={`h-2 w-2 rounded-full ${r.status === "new" ? "bg-lime" : r.status === "replied" ? "bg-sky-400" : "bg-fg/20"}`} />
              <span className="min-w-[140px] font-semibold">{r.name}</span>
              <span className="text-sm text-muted">{r.email}</span>
              {r.project_type && <span className="label rounded-full bg-fg/5 px-2 py-0.5 text-[0.6rem]">{r.project_type}</span>}
              {r.budget && <span className="label rounded-full bg-fg/5 px-2 py-0.5 text-[0.6rem]">{r.budget}</span>}
              <span className="ml-auto font-mono text-xs text-muted">{new Date(r.created_at).toLocaleString("en-IN")}</span>
            </button>
            {open === r.id && (
              <div className="mt-4 space-y-4 pl-8">
                {r.company && <p className="text-sm text-muted">Company: {r.company}</p>}
                <p className="whitespace-pre-wrap leading-relaxed">{r.message}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${r.email}?subject=${encodeURIComponent("Re: your project inquiry")}`}
                    className="rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink"
                  >
                    Reply by email
                  </a>
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      onClick={() => update(r.id, s)}
                      className={`label rounded-full px-3 py-2 ${r.status === s ? "border border-accent text-accent" : "border hairline text-muted"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
