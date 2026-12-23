"use client";

import Link from "next/link";
import { useState } from "react";
import Icon, { type IconName } from "./Icon";

const levels = [
  { n: "Level 01", name: "Awards", meta: "Entry level · 1–3 days", sub: "Everyone", blurb: "A first step for every worker and new starter.", who: "Every worker and new starter", entry: "None", dur: "1–3 days", study: "Classroom · Online · In-house", assess: "Short knowledge test", leads: "Certification level", next: "Certifications", href: "#awards", cta: "See Awards" },
  { n: "Level 02", name: "Certifications", meta: "Professional · 3–6 weeks", sub: "Professional", blurb: "Work as a safety officer or HSE supervisor.", who: "Safety officers, supervisors and team leaders", entry: "An Award, or 1 year of work experience", dur: "3–6 weeks", study: "Classroom · Virtual · Blended", assess: "Written exam and a practical workplace assessment", leads: "Work as a safety officer or HSE supervisor", next: "Diploma", href: "#certifications", cta: "See Certifications" },
  { n: "Level 03", name: "Diplomas", meta: "Advanced · 6–12 months", sub: "Advanced", blurb: "In-depth study for HSE managers and specialists.", who: "HSE professionals and managers", entry: "A Certification, or 3 years of HSE experience", dur: "6–12 months", study: "Blended with live online workshops", assess: "Assignments and a work-based project", leads: "Lead an HSE function, or progress to a Masters", next: "Masters", href: "#diplomas", cta: "See Diplomas" },
  { n: "Level 04", name: "Masters", meta: "Postgraduate · 2 years part-time", sub: "Postgraduate", blurb: "A postgraduate degree with a university partner.", who: "Senior leaders and specialists", entry: "Bachelor’s degree, or Diploma + experience", dur: "2 years part-time", study: "Weekends and online", assess: "Taught modules and a dissertation", leads: "Senior HSE and sustainability leadership", next: "", href: "#masters", cta: "See Masters" },
];

const facts: [string, IconName, "who" | "entry" | "dur" | "study" | "assess" | "leads"][] = [
  ["Who it’s for", "people", "who"], ["Entry requirement", "verified", "entry"], ["Typical duration", "clock", "dur"],
  ["How you study", "classroom", "study"], ["Assessment", "pencil", "assess"], ["What it leads to", "cap", "leads"],
];

/** Four level cards that act as tabs, with a detail panel for the chosen level. */
export function PathwayExplorer() {
  const [i, setI] = useState(1);
  const l = levels[i];
  return (
    <div>
      <div role="tablist" aria-label="Qualification levels" className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {levels.map((x, k) => (
          <button
            key={x.name}
            role="tab"
            type="button"
            aria-selected={i === k}
            onClick={() => setI(k)}
            className={`rounded-t-2xl border-t-4 px-5 text-left ${i === k ? "border-brand bg-navy text-white" : "border-blue bg-[#e8f0fa] text-navy hover:bg-[#dde9f7]"}`}
            style={{ paddingTop: 24 + k * 30, paddingBottom: 28 }}
          >
            <p className={`m-0 text-[11px] font-bold tracking-[0.12em] ${i === k ? "text-brand" : "text-blue-dark"}`}>{x.n.toUpperCase()}</p>
            <p className="m-0 font-display text-2xl font-extrabold">{x.name}</p>
            <p className={`m-0 text-[12px] ${i === k ? "text-[#9fb3c8]" : "text-muted"}`}>{x.meta}</p>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="grid gap-8 rounded-b-2xl bg-[#f3f6fa] p-6 md:p-8 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="mb-1 text-xs font-bold text-blue-dark">{l.n.toUpperCase()} · {l.sub}</p>
          <h3 className="mb-2 font-display text-3xl font-extrabold text-navy">{l.name}</h3>
          <p className="mb-5 text-muted">{l.blurb}</p>
          <div className="flex flex-wrap gap-2">
            <Link href={l.href} className="btn btn-navy !min-h-[42px]">{l.cta}</Link>
            <Link href="/contact#message" className="btn btn-outline !min-h-[42px]">Get advice</Link>
          </div>
          {l.next && <p className="mb-0 mt-4 text-sm text-muted"><Icon name="arrow" size={14} className="mr-1 inline text-brand" />Next step: <b className="text-navy">{l.next}</b></p>}
        </div>
        <dl className="m-0 grid gap-x-8 sm:grid-cols-2">
          {facts.map(([k, ic, f]) => (
            <div key={k} className="flex gap-3 border-b border-line-2 py-3">
              <span className="flex size-9 flex-none items-center justify-center rounded-lg bg-white text-blue-dark"><Icon name={ic} size={17} /></span>
              <div><dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">{k}</dt><dd className="m-0 text-[15px] font-semibold text-navy">{l[f]}</dd></div>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

const subjects = [
  { key: "Health & safety", col: "Occupational health & safety", color: "#1f6fb2", text: "text-blue-dark" },
  { key: "Environment", col: "Environmental management", color: "#2e9e5b", text: "text-green-dark" },
  { key: "Fire safety", col: "Fire safety & emergency", color: "#d7263d", text: "text-red-dark" },
];
const rows = [
  { n: "Level 01", name: "Awards", sub: "Entry level", cells: [["Award in health & safety at work", "1 day"], ["Award in environmental awareness", "1 day"], ["Award in fire safety", "1 day"]] },
  { n: "Level 02", name: "Certifications", sub: "Professional", cells: [["Certificate in occupational health & safety", "4 weeks"], ["Certificate in environmental management", "3 weeks"], ["Certificate in fire safety & risk assessment", "3 weeks"]] },
  { n: "Level 03", name: "Diplomas", sub: "Advanced", cells: [["Diploma in occupational health & safety management", "9 months"], ["Diploma in environmental management", "8 months"], ["Diploma in fire safety & emergency management", "8 months"]] },
  { n: "Level 04", name: "Masters", sub: "Postgraduate", cells: [["MSc Occupational health & safety", "2 years"], ["MSc Environmental management", "2 years"], ["MSc Fire safety engineering & management", "2 years"]] },
];

/** Level × subject table; the chips focus one subject column. */
export function FrameworkTable() {
  const [sel, setSel] = useState("All subjects");
  const cols = subjects.map((s, k) => ({ ...s, k })).filter((s) => sel === "All subjects" || s.key === sel);
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {["All subjects", ...subjects.map((s) => s.key)].map((c) => (
          <button key={c} type="button" aria-pressed={sel === c} onClick={() => setSel(c)} className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-[13px] font-semibold ${sel === c ? "border-navy bg-navy text-white" : "border-line-2 bg-white text-navy hover:border-navy"}`}>
            {c !== "All subjects" && <span className="size-2 rounded-full" style={{ background: subjects.find((s) => s.key === c)?.color }} />}
            {c}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto rounded-2xl border border-[#dbe6f0] bg-white shadow-soft">
        <div className="min-w-[760px]">
          <div className="grid bg-navy text-[13px] font-semibold text-white" style={{ gridTemplateColumns: `150px repeat(${cols.length},1fr)` }}>
            <div className="p-4 text-[11px] tracking-[0.12em] text-[#9fb3c8]">LEVEL</div>
            {cols.map((c) => <div key={c.key} className="flex items-center gap-2 p-4"><span className="size-2.5 rounded-sm" style={{ background: c.color }} />{c.col}</div>)}
          </div>
          {rows.map((r) => (
            <div key={r.name} className="grid border-t border-line" style={{ gridTemplateColumns: `150px repeat(${cols.length},1fr)` }}>
              <div className="bg-[#f3f6fa] p-4"><p className="m-0 text-[10px] font-bold tracking-[0.12em] text-muted">{r.n.toUpperCase()}</p><p className="m-0 font-display text-lg font-extrabold text-navy">{r.name}</p><p className="m-0 text-xs text-muted">{r.sub}</p></div>
              {cols.map((c) => (
                <div key={c.key} className="flex min-h-[106px] flex-col gap-1.5 border-l-[3px] p-4" style={{ borderColor: c.color }}>
                  <p className="m-0 text-[14px] font-semibold leading-snug text-navy">{r.cells[c.k][0]}</p>
                  <p className="m-0 mt-auto flex items-center justify-between text-xs text-muted"><span className="flex items-center gap-1"><Icon name="clock" size={13} />{r.cells[c.k][1]}</span><Link href="/contact#message" className={`font-semibold ${c.text}`}>Details →</Link></p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
