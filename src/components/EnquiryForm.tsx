"use client";

import { useState } from "react";

type Field =
  | { name: string; label: string; type?: "text" | "email" | "tel"; required?: boolean; placeholder?: string; wide?: boolean }
  | { name: string; label: string; type: "select"; options: string[]; wide?: boolean }
  | { name: string; label: string; type: "textarea"; placeholder?: string; required?: boolean }
  | { name: string; label: string; type: "radio"; options: string[] };

const input = "min-h-[46px] rounded-lg border border-line-2 bg-white px-3 text-[15px] text-ink";

export default function EnquiryForm({
  kind, fields, submit, note, consent, tone = "mist", chips, noteLeft, chipCards, chipDefault, aside,
}: {
  kind: string; fields: Field[]; submit: string; note?: string; consent?: string; tone?: "mist" | "white" | "plain"; chips?: { name: string; label: string; options: string[] }; noteLeft?: React.ReactNode; chipCards?: boolean; chipDefault?: string; aside?: React.ReactNode;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [chip, setChip] = useState(chipDefault ?? chips?.options[0] ?? "");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const data = { ...Object.fromEntries(new FormData(form)), kind, ...(chips ? { [chips.name]: chip } : {}) };
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error("failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const cardChips = chips && chipCards && (
    <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4" role="radiogroup" aria-label={chips.label || "Topic"}>
      {chips.options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={chip === o} onClick={() => setChip(o)} className={`flex min-h-12 items-center gap-2.5 rounded-xl border px-4 text-left text-[13px] font-semibold ${chip === o ? "border-navy bg-navy text-white" : "border-line-2 bg-white text-navy hover:border-navy"}`}>
          <span className={`size-2.5 flex-none rounded-full border ${chip === o ? "border-brand bg-brand" : "border-[#9fb3c8] bg-white"}`} />{o}
        </button>
      ))}
    </div>
  );

  const formEl = (
    <form onSubmit={onSubmit} className={`grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4 p-6 md:p-8 ${tone === "mist" ? "bg-mist rounded-[14px]" : tone === "plain" ? "" : "rounded-[14px] border border-line bg-white"}`}>
      {chips && !chipCards && (
        <div className="col-span-full">
          <p className="mb-2 text-sm font-semibold text-navy">{chips.label}</p>
          <div className="flex flex-wrap gap-2">
            {chips.options.map((o) => (
              <button key={o} type="button" aria-pressed={chip === o} onClick={() => setChip(o)} className={`min-h-10 rounded-full border px-4 text-sm font-semibold ${chip === o ? "border-navy bg-navy text-white" : "border-line-2 bg-white text-navy hover:border-navy"}`}>{o}</button>
            ))}
          </div>
        </div>
      )}
      {fields.map((f) => {
        const wide = f.type === "textarea" || f.type === "radio" || ("wide" in f && f.wide);
        if (f.type === "radio") {
          return (
            <fieldset key={f.name} className="col-span-full m-0 border-0 p-0">
              <legend className="mb-2 p-0 text-sm font-semibold text-navy">{f.label}</legend>
              <div className="flex flex-wrap gap-2">
                {f.options.map((o, i) => (
                  <label key={o} className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-line-2 bg-white px-4 text-sm font-semibold text-navy has-[:checked]:border-blue has-[:checked]:bg-[#eef6fd]">
                    <input type="radio" name={f.name} value={o} defaultChecked={i === 0} className="accent-[#1f6fb2]" />{o}
                  </label>
                ))}
              </div>
            </fieldset>
          );
        }
        return (
          <label key={f.name} className={`flex flex-col gap-1.5 text-sm font-semibold text-navy ${wide ? "col-span-full" : ""}`}>
            {f.label}
            {f.type === "select" ? (
              <select name={f.name} className={input}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
            ) : f.type === "textarea" ? (
              <textarea name={f.name} rows={4} required={f.required} placeholder={f.placeholder} className={`${input} py-2.5`} />
            ) : (
              <input name={f.name} type={f.type ?? "text"} required={f.required} placeholder={f.placeholder} className={input} />
            )}
          </label>
        );
      })}
      {consent && (
        <label className="col-span-full flex items-start gap-2.5 text-sm text-muted">
          <input type="checkbox" required className="mt-1 size-4" /> {consent}
        </label>
      )}
      <div className="col-span-full flex flex-wrap items-center justify-between gap-4">
        {noteLeft && <span className="text-sm text-muted">{noteLeft}</span>}
        <button type="submit" disabled={status === "sending"} className="btn btn-brand">{status === "sending" ? "Sending…" : submit}</button>
        {note && <span className="text-sm text-muted">{note}</span>}
      </div>
      <p role="status" className="col-span-full m-0 text-sm font-semibold">
        {status === "sent" && <span className="text-green-dark">Thank you. We have your message and will reply soon.</span>}
        {status === "error" && <span className="text-red-dark">Something went wrong. Please check your details and try again.</span>}
      </p>
    </form>
  );
  return (
    <>
      {cardChips}
      {aside ? <div className="grid overflow-hidden rounded-[20px] border border-line bg-white shadow-soft lg:grid-cols-[1.7fr_1fr]">{formEl}{aside}</div> : formEl}
    </>
  );
}
