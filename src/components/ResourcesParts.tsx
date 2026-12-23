"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";

const topicColor: Record<string, string> = { "HSE alerts": "bg-[#fde2e6] text-red-dark", "Law updates": "bg-[#eef1f6] text-navy", "Industry insights": "bg-[#e3eef8] text-blue-dark", "Company news": "bg-[#dff3e7] text-green-dark" };

export type NewsItem = { cat: string; date: string; title: string; extra?: string };

/** Featured article with a side list, filterable by topic. */
export function NewsBoard({ items, children }: { items: NewsItem[]; children?: React.ReactNode }) {
  const cats = ["HSE alerts", "Law updates", "Industry insights", "Company news"];
  const [active, setActive] = useState("All");
  const shown = active === "All" ? items : items.filter((n) => n.cat === active);
  const [first, ...rest] = shown;
  return (
    <div>
      <div role="tablist" aria-label="News topics" className="mb-6 flex flex-wrap gap-2">
        {["All", ...cats].map((c) => (
          <button key={c} role="tab" type="button" aria-selected={active === c} onClick={() => setActive(c)} className={`min-h-10 rounded-full border px-4 text-[13px] font-semibold ${active === c ? "border-navy bg-navy text-white" : "border-line-2 bg-white text-navy hover:border-navy"}`}>{c}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
        {first ? (
          <article className="overflow-hidden rounded-2xl border border-[#dbe6f0] bg-white shadow-soft">
            <div className="flex h-72 items-end bg-[#dce6ee] p-3 text-xs text-[#3d5166]">Real photo: HSE manager reviewing documents</div>
            <div className="p-6">
              <p className="mb-2 flex items-center gap-2 text-xs"><span className={`rounded px-2 py-0.5 font-semibold ${topicColor[first.cat]}`}>{first.cat}</span><span className="text-muted">{first.date}{first.extra ? ` · ${first.extra}` : ""}</span></p>
              <h3 className="mb-3 font-display text-2xl font-bold leading-snug text-navy">{first.title}</h3>
              <Link href="/resources#news" className="text-sm font-semibold">Read article →</Link>
            </div>
          </article>
        ) : <p className="text-muted">Nothing here yet.</p>}
        <div className="flex flex-col gap-3">
          {rest.map((n) => (
            <article key={n.title} className="flex items-center gap-4 rounded-xl border border-[#dbe6f0] bg-white p-3 shadow-soft">
              <span className="flex h-16 w-24 flex-none items-center justify-center rounded-lg bg-[#dce6ee] text-[11px] text-[#3d5166]">Photo</span>
              <div className="min-w-0"><p className="mb-1 flex items-center gap-2 text-[11px]"><span className={`rounded px-1.5 py-0.5 font-semibold ${topicColor[n.cat]}`}>{n.cat}</span><span className="text-muted">{n.date}</span></p><h3 className="m-0 font-display text-[15px] font-bold leading-snug text-navy">{n.title}</h3></div>
            </article>
          ))}
          {children}
        </div>
      </div>
    </div>
  );
}

export type FaqGroup = { name: string; items: [string, string][] };

/** FAQ topics on the left, answers in the middle, contact card on the right. */
export function FaqTopics({ groups }: { groups: FaqGroup[] }) {
  const [i, setI] = useState(0);
  const g = groups[i];
  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[200px_1fr_300px]">
      <div role="tablist" aria-label="FAQ topics" className="flex flex-col gap-2">
        {groups.map((x, k) => (
          <button key={x.name} role="tab" type="button" aria-selected={i === k} onClick={() => setI(k)} className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-left text-sm font-semibold ${i === k ? "border-navy bg-navy text-white" : "border-line-2 bg-white text-navy hover:border-navy"}`}>
            {x.name}<span className={`rounded px-1.5 text-xs ${i === k ? "bg-[#1b8a8a] text-white" : "bg-[#dff3ef] text-[#0f5d5d]"}`}>{x.items.length}</span>
          </button>
        ))}
      </div>
      <div>
        <h3 className="mb-3 font-display text-xl font-bold text-navy">{g.name}</h3>
        <div className="flex flex-col gap-3">
          {g.items.map(([q, a]) => (
            <div key={q} className="rounded-lg border-l-4 border-[#1b8a8a] bg-white p-4 shadow-soft"><b className="block text-navy">{q}</b><p className="m-0 mt-1.5 text-[14px] leading-relaxed text-muted">{a}</p></div>
          ))}
        </div>
      </div>
      <aside className="rounded-2xl border border-[#dbe6f0] bg-white p-5 shadow-soft">
        <h3 className="mb-1 font-display text-lg font-bold text-navy">Still have a question?</h3>
        <p className="mb-4 text-sm text-muted">Talk to a real person.</p>
        {([["chat", "Chat on WhatsApp"], ["phone", "[Phone number]"], ["mail", "[info@email]"]] as const).map(([ic, t]) => (
          <Link key={t} href="/contact" className="mb-2 flex items-center gap-3 rounded-lg border border-line-2 px-3 py-2.5 text-sm font-semibold !text-navy hover:no-underline"><span className="flex size-8 items-center justify-center rounded-md bg-[#dff3ef] text-[#0f5d5d]"><Icon name={ic} size={16} /></span>{t}</Link>
        ))}
      </aside>
    </div>
  );
}

/** One-line email subscribe box. */
export function SubscribeForm({ title, note, kind }: { title?: string; note?: string; kind: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: "Subscriber", email: new FormData(form).get("email"), kind }) });
      if (!res.ok) throw new Error("failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }
  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-navy p-5 text-white">
      {title && <h3 className="m-0 flex items-center gap-2 font-display text-[16px] font-bold"><Icon name="mail" size={16} />{title}</h3>}
      {note && <p className="mb-3 mt-1 text-xs text-[#9fb3c8]">{note}</p>}
      <div className="flex gap-2">
        <input name="email" type="email" required aria-label="Your work email" placeholder="Your work email" className="min-h-[44px] min-w-0 flex-1 rounded-lg border-0 bg-white px-3 text-[14px] text-ink" />
        <button type="submit" disabled={status === "sending"} className="btn btn-brand !min-h-[44px]">{status === "sending" ? "…" : "Subscribe"}</button>
      </div>
      <p role="status" className="mb-0 mt-2 text-xs">{status === "sent" && <span className="text-[#7fd3a0]">Thank you. You are subscribed.</span>}{status === "error" && <span className="text-[#ff9aa8]">Please check your email and try again.</span>}</p>
    </form>
  );
}
