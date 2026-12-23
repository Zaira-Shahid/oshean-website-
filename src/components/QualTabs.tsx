"use client";

import Link from "next/link";
import { useState } from "react";

const tabs = [
  { name: "Occupational health & safety", subj: "Health & Safety", levels: [["Level 1 · Award", "1–3 days", "Award in Health & Safety at Work", "For every worker and new starter"], ["Level 2 · Certificate", "1–4 weeks", "Certificate in Occupational Health & Safety", "For supervisors and safety officers"], ["Level 3 · Diploma", "6 months – 2 years", "Diploma in Occupational Health & Safety", "For HSE professionals and managers"], ["Level 4 · Masters", "University partner", "Masters in Occupational Health & Safety", "For senior leaders and specialists"]] },
  { name: "Environment & sustainability", subj: "Environment", levels: [["Level 1 · Award", "1–3 days", "Award in Environmental Awareness", "For every worker and new starter"], ["Level 2 · Certificate", "1–4 weeks", "Certificate in Environmental Management", "For supervisors and environment officers"], ["Level 3 · Diploma", "6 months – 2 years", "Diploma in Environmental Management", "For environment professionals and managers"], ["Level 4 · Masters", "University partner", "Masters in Environmental Management", "For senior leaders and specialists"]] },
  { name: "Fire safety & emergency", subj: "Fire Safety", levels: [["Level 1 · Award", "1–3 days", "Award in Fire Safety", "For every worker and new starter"], ["Level 2 · Certificate", "1–4 weeks", "Certificate in Fire Safety & Risk Assessment", "For fire wardens and safety officers"], ["Level 3 · Diploma", "6 months – 2 years", "Diploma in Fire Safety & Emergency Management", "For fire safety professionals and managers"], ["Level 4 · Masters", "University partner", "Masters in Fire Safety Engineering & Management", "For senior leaders and specialists"]] },
];

export default function QualTabs() {
  const [i, setI] = useState(0);
  const t = tabs[i];
  return (
    <div>
      <div role="tablist" aria-label="Qualification areas" className="mb-6 flex flex-wrap gap-2">
        {tabs.map((x, k) => (
          <button key={x.name} role="tab" type="button" aria-selected={i === k} onClick={() => setI(k)} className={`min-h-10 rounded-full border px-4 text-[14px] font-semibold ${i === k ? "border-blue bg-blue text-white" : "border-line-2 bg-white text-navy hover:border-navy"}`}>{x.name}</button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.levels.map(([lv, dur, title, who], k) => (
          <div key={lv} className={`flex min-h-[210px] flex-col gap-2 rounded-xl border-t-4 border-blue p-5 ${k === 3 ? "bg-[#e8f0fa]" : "bg-white"} border-x border-b border-line`}>
            <p className="m-0 flex items-center justify-between text-[11px] text-muted"><span className="rounded bg-[#e3eef8] px-2 py-0.5 font-semibold text-blue-dark">{lv}</span>{dur}</p>
            <h3 className="m-0 font-display text-lg font-bold leading-snug text-navy">{title}</h3>
            <p className="m-0 text-[13px] text-muted">{who}</p>
            <Link href="/qualifications" className="mt-auto pt-3 text-sm font-semibold text-blue-dark">View qualification →</Link>
          </div>
        ))}
      </div>
      <p className="mb-0 mt-5 text-[13px] text-muted">International qualifications from global awarding bodies will be added here once approvals are in place.</p>
    </div>
  );
}
