"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";

const data = [
  { name: "Oil & gas", risks: ["Fire & explosion", "H2S and toxic gas", "Confined spaces", "Process safety"], training: "Process safety, H2S, permit to work", services: "Gas testing, lifting inspection, PSM audits", manpower: "HSE officers, gas testers, fire watchers", equipment: "Gas detectors, SCBA, FR clothing" },
  { name: "Construction", risks: ["Work at height", "Falling objects", "Lifting operations", "Excavation"], training: "Work at height, scaffolding, lifting", services: "Scaffold and lifting inspection, site HSE audits", manpower: "HSE officers, safety supervisors, fire watchers", equipment: "Harnesses, helmets, barriers, signage" },
  { name: "Manufacturing", risks: ["Machinery hazards", "Manual handling", "Noise and dust", "Electrical"], training: "ISO 45001, manual handling, machine safety", services: "Machinery inspection, noise and air testing", manpower: "HSE officers, safety supervisors", equipment: "PPE, machine guarding, first aid kits" },
  { name: "Textile", risks: ["Fire in lint and fabric", "Machine entanglement", "Chemical handling", "Evacuation"], training: "Fire safety, evacuation, chemical handling", services: "Machine guarding inspection, compliance audits", manpower: "Fire safety supervisors, HSE officers", equipment: "Extinguishers, alarms, signage" },
  { name: "Energy & power", risks: ["Electrical hazards", "Hot work", "Work at height", "Stored energy"], training: "Electrical safety, LOTO, permit to work", services: "Asset inspection, environmental compliance", manpower: "HSE officers, fire watchers, hole watchers", equipment: "Insulated PPE, gas detectors, rescue kits" },
  { name: "Chemical & pharma", risks: ["Toxic release", "Fire and reactivity", "Spills", "Exposure"], training: "Chemical safety, emergency response", services: "Environmental testing, process safety audits", manpower: "HSE officers, environmental officers", equipment: "Spill kits, eye wash, respirators" },
  { name: "Food & beverage", risks: ["Slips and falls", "Ammonia and gases", "Hot surfaces", "Hygiene"], training: "Food safety awareness, ISO 22000 readiness", services: "Workplace inspections, waste management", manpower: "HSE officers, safety supervisors", equipment: "PPE, first aid, signage" },
  { name: "Logistics & warehousing", risks: ["Forklift incidents", "Manual handling", "Racking collapse", "Warehouse fire"], training: "Forklift operator, manual handling", services: "Site inspections, lifting equipment checks", manpower: "Safety supervisors, first aiders", equipment: "Signage, barriers, fire equipment" },
];

const boxes: ["training" | "services" | "manpower" | "equipment", string, string][] = [
  ["training", "Training", "#f2b705"], ["services", "Services", "#3fa7d6"], ["manpower", "Manpower", "#0b2545"], ["equipment", "Equipment", "#ff6a13"],
];

/** Industry list on the left; risks and the OSHEAN offer for the chosen industry on the right. */
export function IndustryExplorer() {
  const [i, setI] = useState(0);
  const d = data[i];
  return (
    <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
      <div role="tablist" aria-label="Industries" className="flex flex-col gap-2">
        {data.map((x, k) => (
          <button key={x.name} role="tab" type="button" aria-selected={i === k} onClick={() => setI(k)} className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-left text-[14px] font-semibold ${i === k ? "border-navy bg-navy text-white" : "border-line-2 bg-white text-navy hover:border-navy"}`}>
            <span className={`flex size-7 flex-none items-center justify-center rounded-md text-xs font-bold ${i === k ? "bg-green text-white" : "bg-green-soft text-green-dark"}`}>0{k + 1}</span>
            {x.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="grid overflow-hidden rounded-2xl bg-[#e6f4ec] md:grid-cols-[0.8fr_1.4fr]">
        <div className="relative flex min-h-56 items-end bg-[#cfe3d8] p-4 text-xs font-medium text-[#3d5166]">Real photo: {d.name} site</div>
        <div className="p-6 md:p-7">
          <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-green-dark">Industry</p>
          <h3 className="mb-4 font-display text-3xl font-extrabold text-navy">{d.name}</h3>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">Main risks</p>
          <div className="mb-5 flex flex-wrap gap-2">
            {d.risks.map((r) => <span key={r} className="inline-flex items-center gap-1.5 rounded-full border border-[#f2b8c0] bg-white px-3 py-1 text-xs font-semibold text-red-dark"><Icon name="alert" size={12} />{r}</span>)}
          </div>
          <div className="mb-5 grid gap-3 sm:grid-cols-2">
            {boxes.map(([k, label, c]) => (
              <div key={k} className="rounded-xl bg-white p-4" style={{ borderTop: `3px solid ${c}` }}>
                <p className="m-0 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">{label}</p>
                <p className="m-0 mt-1 text-[14px] font-semibold text-navy">{d[k]}</p>
              </div>
            ))}
          </div>
          <Link href="#discuss" className="btn btn-navy !min-h-[44px]">Get a plan for {d.name}</Link>
        </div>
      </div>
    </div>
  );
}
