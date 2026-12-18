"use client";

import { useState } from "react";
import { levels } from "@/data/content";

export default function LearningPathway() {
  const [active, setActive] = useState(0);
  const sel = levels[active];
  return (
    <section id="training" className="bg-white">
      <div className="wrap py-16 md:py-[88px]">
        <p className="eyebrow text-[#8a6400]">Learning pathway</p>
        <h2 className="h2 mb-3">From your first course to a Masters</h2>
        <p className="lead mb-9">Pick a step to see what it covers.</p>

        <div className="mb-6 grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-3">
          {levels.map((l, i) => {
            const on = i === active;
            return (
              <button
                key={l.name}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                className={`min-h-24 cursor-pointer rounded-xl border-2 p-[18px] text-left transition-colors ${on ? "border-navy bg-navy text-white" : "border-[#f5de95] bg-[#fffaeb] text-navy hover:border-amber"}`}
              >
                <span className="mb-1.5 block text-[13px] font-semibold opacity-85">Step {i + 1}</span>
                <span className="mb-1 block font-display text-lg font-bold">{l.name}</span>
                <span className="block text-sm">{l.dur}</span>
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="flex flex-wrap gap-x-12 gap-y-6 rounded-[14px] border border-[#f5de95] bg-[#fffaeb] px-8 py-7">
          <div className="min-w-0 flex-[1_1_280px]">
            <p className="mb-2 font-display text-2xl font-bold text-navy">{sel.name}</p>
            <p className="mb-1 text-[15px] text-muted">Duration: {sel.dur}</p>
            <p className="m-0 text-[15px] text-muted">For: {sel.who}</p>
          </div>
          <div className="min-w-0 flex-[2_1_380px]">
            <p className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-amber-dark">Examples</p>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {sel.examples.map((e) => (
                <li key={e} className="rounded-lg border border-[#f0d98a] bg-white px-3 py-2 text-[15px] text-navy">{e}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
