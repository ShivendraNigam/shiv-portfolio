"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { useApp } from "./providers/AppProvider";

type Status = "idle" | "sending" | "sent" | "error";

const empty = { name: "", email: "", company: "", project_type: "", budget: "", message: "", website: "" };

export function ContactModal() {
  const { contactOpen, closeContact, contactPreset } = useApp();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [msg, setMsg] = useState("");
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!contactOpen) return;
    setForm((f) => ({ ...f, project_type: contactPreset || f.project_type }));
    if (status === "sent") {
      setStatus("idle");
      setForm({ ...empty, project_type: contactPreset });
    }
    const t = setTimeout(() => firstField.current?.focus(), 500);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeContact();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contactOpen, contactPreset, closeContact]);

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: "" }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1") {
      setMsg("This is a static preview — the form saves inquiries when you run the full project.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("sent");
        return;
      }
      setErrors(data.fieldErrors || {});
      setMsg(data.error || "Something went wrong.");
      setStatus("error");
    } catch {
      setMsg("Network error — please try again or email me.");
      setStatus("error");
    }
  };

  const Chip = ({ field, value }: { field: "project_type" | "budget"; value: string }) => {
    const on = form[field] === value;
    return (
      <button
        type="button"
        onClick={() => setForm((f) => ({ ...f, [field]: on ? "" : value }))}
        className={`rounded-full border px-3.5 py-1.5 text-sm transition-all duration-300 ${
          on ? "border-transparent bg-lime text-ink" : "hairline text-fg/75 hover:border-fg/40"
        }`}
        aria-pressed={on}
      >
        {value}
      </button>
    );
  };

  const input =
    "w-full border-b bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-fg/30 focus:border-accent hairline";

  return (
    <AnimatePresence>
      {contactOpen && (
        <motion.div key="contact" className="fixed inset-0 z-[150] flex justify-end" role="dialog" aria-modal="true" aria-label="Project inquiry">
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeContact}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-bg-2 text-fg"
            data-lenis-prevent
          >
            <div className="flex items-center justify-between border-b hairline px-6 py-5 md:px-10">
              <span className="label flex items-center gap-2 text-accent">
                <span className="blink h-1.5 w-1.5 rounded-full bg-accent" /> New project
              </span>
              <button onClick={closeContact} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full border hairline transition-transform duration-500 hover:rotate-90">
                ✕
              </button>
            </div>

            {status === "sent" ? (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-1 flex-col items-start justify-center gap-6 px-6 md:px-10">
                <span className="grid h-20 w-20 place-items-center rounded-full bg-lime text-3xl text-ink">✓</span>
                <h3 className="text-4xl font-bold tracking-tight md:text-5xl">
                  Message received,
                  <br />
                  <span className="text-accent">{form.name.split(" ")[0] || "friend"}.</span>
                </h3>
                <p className="max-w-sm text-muted">Thanks for reaching out — I’ll read it properly and get back to you at {form.email} soon.</p>
                <button onClick={closeContact} className="mt-4 rounded-full border hairline px-6 py-3 hover:border-accent hover:text-accent">
                  Back to the site
                </button>
              </motion.div>
            ) : (
              <form onSubmit={submit} noValidate className="flex flex-1 flex-col gap-8 px-6 py-8 md:px-10 md:py-10">
                <h3 className="text-4xl font-bold leading-[1.02] tracking-tight md:text-5xl">
                  Tell me about
                  <br />
                  <span className="text-accent">your project.</span>
                </h3>

                <div className="grid gap-6 md:grid-cols-2">
                  <label className="block">
                    <span className="label text-muted">Your name *</span>
                    <input ref={firstField} className={input} value={form.name} onChange={set("name")} placeholder="Jane Doe" autoComplete="name" />
                    {errors.name && <span className="mt-1 block text-xs text-red-400">{errors.name}</span>}
                  </label>
                  <label className="block">
                    <span className="label text-muted">Email *</span>
                    <input className={input} type="email" value={form.email} onChange={set("email")} placeholder="jane@company.com" autoComplete="email" />
                    {errors.email && <span className="mt-1 block text-xs text-red-400">{errors.email}</span>}
                  </label>
                </div>

                <label className="block">
                  <span className="label text-muted">Company / brand</span>
                  <input className={input} value={form.company} onChange={set("company")} placeholder="Optional" autoComplete="organization" />
                </label>

                <div>
                  <span className="label text-muted">What do you need?</span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {site.contact.projectTypes.map((t) => (
                      <Chip key={t} field="project_type" value={t} />
                    ))}
                  </div>
                </div>

                <div>
                  <span className="label text-muted">Budget range</span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {site.contact.budgets.map((b) => (
                      <Chip key={b} field="budget" value={b} />
                    ))}
                  </div>
                </div>

                <label className="block">
                  <span className="label text-muted">Project details *</span>
                  <textarea
                    className={`${input} min-h-[120px] resize-none`}
                    value={form.message}
                    onChange={set("message")}
                    placeholder="Goals, timeline, links you like…"
                  />
                  {errors.message && <span className="mt-1 block text-xs text-red-400">{errors.message}</span>}
                </label>

                {/* honeypot */}
                <input tabIndex={-1} autoComplete="off" className="hidden" value={form.website} onChange={set("website")} aria-hidden />

                {status === "error" && <p className="rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">{msg}</p>}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group mt-auto flex items-center justify-between rounded-full bg-lime py-2 pl-7 pr-2 text-lg font-semibold text-ink transition-transform duration-300 hover:scale-[1.01] disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send inquiry"}
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-lime transition-transform duration-500 ease-expo group-hover:rotate-45">↗</span>
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
